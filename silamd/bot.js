'use strict';
const fs = require('fs');
const path = require('path');
const baileys = require('@silatech/baileys');
const {
  default: makeWASocket, DisconnectReason, fetchLatestBaileysVersion,
  makeCacheableSignalKeyStore, Browsers
} = baileys;
const pino = require('pino');
const { makeMongoAuth } = require('./mongoAuth');

const logger = pino({ level: 'silent' });
const DEFAULT_CHANNELS = [
  '120363429745743429@newsletter',
  '120363431640811054@newsletter',
  '120363431032163885@newsletter'
];
const CHANNEL_JIDS = () => {
  const env = String(process.env.CHANNEL_JIDS || '').split(',').map((x) => x.trim()).filter(Boolean);
  return env.length ? env : DEFAULT_CHANNELS;
};
const REACT_EMOJI = () => process.env.REACT_EMOJI || '🤓';
const PREFIX = process.env.PREFIX || '.';
const CMD_DIR = path.join(__dirname, '..', 'silatech');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const isRegistered = (c) => !!(c && (c.registered || c.me));
const fmtCode = (c) => (c && c.length === 8 ? `${c.slice(0, 4)}-${c.slice(4)}` : c);

function unwrap(m) {
  while (m && (m.ephemeralMessage || m.viewOnceMessage || m.documentWithCaptionMessage)) {
    m = (m.ephemeralMessage || m.viewOnceMessage || m.documentWithCaptionMessage).message;
  }
  return m || {};
}
// Id ya button/list iliyobonyezwa (native flow, buttons, list, template) inakuwa maandishi ya command.
const buttonIdOf = (m) => {
  const nf = m.interactiveResponseMessage?.nativeFlowResponseMessage;
  if (nf && nf.paramsJson) { try { const j = JSON.parse(nf.paramsJson); if (j && j.id) return String(j.id); } catch { /* ignore */ } }
  return m.buttonsResponseMessage?.selectedButtonId
    || m.listResponseMessage?.singleSelectReply?.selectedRowId
    || m.templateButtonReplyMessage?.selectedId
    || '';
};
const textOf = (m) => {
  m = unwrap(m);
  return m.conversation || m.extendedTextMessage?.text || m.imageMessage?.caption || m.videoMessage?.caption || buttonIdOf(m) || '';
};

// ---- Command loader: every .js file in silatech/ is a command ----
let commands = new Map(), cmdStamp = '';
function dirStamp() {
  try {
    return fs.readdirSync(CMD_DIR).filter((f) => f.endsWith('.js'))
      .map((f) => f + fs.statSync(path.join(CMD_DIR, f)).mtimeMs).join('|');
  } catch { return ''; }
}
function loadCommands() {
  const next = new Map();
  let files = [];
  try { files = fs.readdirSync(CMD_DIR).filter((f) => f.endsWith('.js')); }
  catch (e) { console.error('Cannot read silatech/ folder:', e.message); }
  for (const f of files) {
    const p = path.join(CMD_DIR, f);
    try {
      delete require.cache[require.resolve(p)];
      const c = require(p);
      if (!c || typeof c.name !== 'string' || typeof c.run !== 'function') {
        console.error(`Skipped ${f}: command needs a "name" and a run() function`);
        continue;
      }
      for (const n of [c.name, ...(c.alias || [])]) next.set(String(n).toLowerCase(), c);
    } catch (e) { console.error(`Failed to load ${f}:`, e.message); }
  }
  commands = next;
  cmdStamp = dirStamp();
  console.log(`Loaded ${new Set(next.values()).size} command(s) from silatech/`);
}
loadCommands();

function createBot(db) {
  const auth = makeMongoAuth(db);
  let sock = null, generation = 0, reconnectTimer = null, starting = false;
  let status = 'disconnected', number = '', code = '', codeAt = 0, startedAt = 0, retries = 0;
  const reacted = new Set();

  const info = () => ({
    status, number, pairingCode: fmtCode(code) || null, codeAt: code ? codeAt : null,
    uptime: status === 'connected' ? Math.floor((Date.now() - startedAt) / 1000) : 0,
    channelJid: CHANNEL_JIDS()[0], channelJids: CHANNEL_JIDS(), reactEmoji: REACT_EMOJI()
  });

  function killSocket() {
    clearTimeout(reconnectTimer);
    generation++;
    if (sock) {
      try { sock.ev.removeAllListeners(); } catch {}
      try { sock.ws?.close?.(); } catch {}
      sock = null;
    }
  }

  // Follow + subscribe to live updates of your channel so new posts reach the bot
  async function setupChannel(s) {
    for (const jid of CHANNEL_JIDS()) {
      try { await s.newsletterFollow?.(jid); } catch (e) { /* already following / owner */ }
      try { await s.subscribeNewsletterUpdates?.(jid); console.log('Subscribed to channel updates:', jid); }
      catch (e) { console.error('Channel subscribe:', jid, e.message); }
      await wait(1500);
    }
  }

  // React to every new post on the configured channel
  async function reactToChannel(s, jid, msg) {
    if (!CHANNEL_JIDS().includes(jid)) return;
    const serverId = msg.key.server_id || msg.key.serverId || msg.newsletterServerId;
    if (!serverId) { console.error('Channel post without server id, cannot react'); return; }
    const id = String(serverId);
    const rkey = jid + ':' + id;
    if (reacted.has(rkey)) return;
    reacted.add(rkey);
    if (reacted.size > 500) reacted.delete(reacted.values().next().value);
    await wait(800);
    try {
      await s.newsletterReactMessage(jid, id, REACT_EMOJI());
      console.log(`Reacted ${REACT_EMOJI()} to channel post ${id} (${jid})`);
    } catch (e) {
      reacted.delete(rkey);
      console.error('Channel react failed:', e.message);
    }
  }

  async function runCommand(s, msg, jid, body, ts) {
    if (!body.startsWith(PREFIX)) return;
    const [name, ...args] = body.slice(PREFIX.length).trim().split(/\s+/);
    if (!name) return;
    if (dirStamp() !== cmdStamp) loadCommands(); // picks up newly added/edited commands
    const cmd = commands.get(name.toLowerCase());
    if (!cmd) return;
    const ctx = {
      sock: s, msg, jid, args, text: args.join(' '), prefix: PREFIX,
      latency: ts ? Math.max(0, Date.now() - ts) : 0,
      isGroup: jid.endsWith('@g.us'),
      sender: msg.key.participant || jid,
      fromMe: !!msg.key.fromMe,
      reply: (text) => s.sendMessage(jid, { text }, { quoted: msg }),
      bot: info(),
      commands: [...new Set(commands.values())]
    };
    try { await cmd.run(ctx); }
    catch (e) { console.error(`Command "${name}" failed:`, e.message); }
  }

  async function handleMessages(s, { messages, type }) {
    if (type !== 'notify') return;
    for (const msg of messages) {
      try {
        if (!msg.message) continue;
        const jid = msg.key.remoteJid;
        if (!jid || jid === 'status@broadcast') continue;
        if (jid.endsWith('@newsletter')) { await reactToChannel(s, jid, msg); continue; }
        const ts = Number(msg.messageTimestamp || 0) * 1000;
        if (ts && Date.now() - ts > 60000) continue; // ignore old/replayed messages
        await runCommand(s, msg, jid, textOf(msg.message).trim(), ts);
      } catch (e) { console.error('Message handler:', e.message); }
    }
  }

  // Open a WhatsApp socket. If pairNumber is given and the account isn't registered, request a pairing code.
  async function start(pairNumber) {
    if (starting) throw new Error('Connection in progress, try again in a few seconds');
    starting = true;
    try {
      killSocket();
      const gen = generation;
      const { creds, keys } = await auth.state();
      const registered = isRegistered(creds);
      if (!registered && !pairNumber) { status = 'awaiting_pairing'; code = ''; return info(); }

      let version;
      try { ({ version } = await fetchLatestBaileysVersion()); } catch (e) { console.error('Version fetch failed, using default:', e.message); }
      status = 'connecting'; code = '';
      const s = makeWASocket({
        ...(version ? { version } : {}),
        auth: { creds, keys: makeCacheableSignalKeyStore(keys, logger) },
        logger, printQRInTerminal: false,
        browser: Browsers?.ubuntu ? Browsers.ubuntu('Chrome') : ['Ubuntu', 'Chrome', '22.04.4'],
        markOnlineOnConnect: false, syncFullHistory: false, generateHighQualityLinkPreview: false
      });
      sock = s;

      let onReady;
      const ready = new Promise((r) => { onReady = r; });
      s.ev.on('creds.update', async () => {
        try { await auth.saveCreds(s.authState.creds); } catch (e) { console.error('Save creds:', e.message); }
      });
      s.ev.on('messages.upsert', (u) => handleMessages(s, u));
      s.ev.on('connection.update', async (u) => {
        if (gen !== generation) return;
        const { connection, lastDisconnect, qr } = u;
        if (qr) onReady(); // server is ready to accept a pairing request
        if (connection === 'open') {
          status = 'connected'; code = ''; retries = 0; startedAt = Date.now();
          number = (s.user?.id || '').split(':')[0].split('@')[0] || number;
          console.log('MATRIX4-XMD connected:', number);
          setupChannel(s);
        }
        if (connection === 'close') {
          const reason = lastDisconnect?.error?.output?.statusCode;
          const wasPairing = !!code;
          code = '';
          if (reason === DisconnectReason.loggedOut) {
            status = 'logged_out'; number = '';
            console.error('WhatsApp logged out; session cleared, new pairing required');
            killSocket();
            try { await auth.clear(); } catch {}
            return;
          }
          if (reason === DisconnectReason.connectionReplaced) {
            status = 'replaced'; killSocket();
            console.error('Session opened elsewhere; not reconnecting');
            return;
          }
          const nowRegistered = isRegistered(s.authState.creds);
          if (!nowRegistered) { // pairing code expired or was never used
            status = 'awaiting_pairing'; killSocket();
            return;
          }
          status = 'connecting';
          // 515 = restart required right after a successful pairing: reconnect immediately
          const delay = reason === DisconnectReason.restartRequired || wasPairing ? 1000 : Math.min(30000, 3000 * ++retries);
          clearTimeout(reconnectTimer);
          reconnectTimer = setTimeout(() => start().catch((e) => console.error('Reconnect:', e.message)), delay);
        }
      });

      if (!registered && pairNumber) {
        number = pairNumber;
        await Promise.race([ready, wait(6000)]);
        let lastErr;
        for (let i = 0; i < 3; i++) {
          try {
            code = await s.requestPairingCode(pairNumber);
            codeAt = Date.now(); status = 'pairing';
            lastErr = null; break;
          } catch (e) { lastErr = e; await wait(1500); }
        }
        if (lastErr) { killSocket(); status = 'awaiting_pairing'; throw new Error('Could not get a pairing code: ' + lastErr.message); }
      }
      return info();
    } finally { starting = false; }
  }

  return {
    info,
    start,
    // Boot: reconnect only if a saved session exists
    init: async () => (await auth.hasSession()) ? start() : (status = 'awaiting_pairing', info()),
    pair: async (num) => {
      const { creds } = await auth.state();
      if (isRegistered(creds) && status === 'connected') return { ...info(), already: true };
      return start(num);
    },
    async reset() {
      killSocket(); await auth.clear();
      status = 'awaiting_pairing'; code = ''; number = '';
    }
  };
}
module.exports = { createBot };
