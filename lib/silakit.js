'use strict';
// Vifaa vya pamoja kwa commands za @silatech/baileys (silabaileys).
const { card, row, image, FOOTER, BOT_NAME, OWNER_NAME, OWNER_NUMBER } = require('./theme');

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const num = (jid) => String(jid || '').split('@')[0].split(':')[0];
const botNum = (ctx) => num(ctx.sock.user && ctx.sock.user.id);

const innerOf = (m) => (m && (m.ephemeralMessage?.message || m.viewOnceMessage?.message || m.documentWithCaptionMessage?.message)) || m || {};
// Ujumbe uliojibiwa (quoted), kama {message, key}
const quotedOf = (ctx) => {
  const m = innerOf(ctx.msg.message);
  const type = Object.keys(m).find((k) => m[k] && m[k].contextInfo);
  const ci = type ? m[type].contextInfo : null;
  if (!ci || !ci.quotedMessage) return null;
  return { message: innerOf(ci.quotedMessage), key: { remoteJid: ctx.jid, id: ci.stanzaId, participant: ci.participant, fromMe: false } };
};
const MEDIA_RE = /^(image|video|audio|sticker|document)Message$/;
const mediaType = (m) => { const k = Object.keys(m || {}).find((x) => MEDIA_RE.test(x)); return k ? k.replace('Message', '') : null; };
// Pakua media kutoka kwa ujumbe uliojibiwa, au kutoka kwa ujumbe wenyewe (picha yenye caption)
const mediaFrom = async (ctx, want) => {
  const candidates = [quotedOf(ctx), { message: innerOf(ctx.msg.message), key: ctx.msg.key }].filter(Boolean);
  for (const c of candidates) {
    const t = mediaType(c.message);
    if (t && (!want || want.includes(t))) {
      const buffer = await ctx.sock.downloadMedia({ message: c.message });
      return { buffer, type: t, mime: c.message[t + 'Message'].mimetype, name: c.message[t + 'Message'].fileName };
    }
  }
  return null;
};

const isOwner = (ctx) => {
  if (ctx.fromMe) return true;
  const list = String(process.env.OWNER_NUMBER || OWNER_NUMBER).split(',').map((x) => x.replace(/\D/g, '')).filter(Boolean);
  return list.includes(num(ctx.sender));
};

// Kila command inapita hapa: makosa yanakamatwa na mtumiaji anapata ujumbe safi.
const cmd = (meta, fn) => ({
  alias: [], category: 'Interactive', ...meta,
  run: async (ctx) => {
    ctx.cmdName = meta.name;
    try {
      if (meta.owner && !isOwner(ctx)) return await ctx.reply(card('MARUFUKU', ['Command hii ni ya mmiliki wa bot tu.']));
      if (meta.group && !ctx.isGroup) return await ctx.reply(card(meta.name.toUpperCase(), ['Tumia command hii ndani ya group.']));
      await fn(ctx);
    } catch (e) {
      console.error(`Command "${meta.name}" failed:`, e.message);
      await ctx.reply(card('HITILAFU', [String(e.message || e).slice(0, 160)])).catch(() => {});
    }
  }
});

// on/off kwa vipengele vya socket (anti-call, auto-typing, anti-delete)
const toggle = async (ctx, key, title, enableFn, opts) => {
  const state = (ctx.sock.__sila = ctx.sock.__sila || {});
  const a = (ctx.args[0] || '').toLowerCase();
  if (a === 'on') {
    if (state[key]) return ctx.reply(card(title, ['Tayari imewashwa.']));
    state[key] = enableFn(opts);
    return ctx.reply(card(title, ['Imewashwa.']));
  }
  if (a === 'off') {
    if (!state[key]) return ctx.reply(card(title, ['Haikuwa imewashwa.']));
    if (typeof state[key] === 'function') state[key]();
    state[key] = null;
    return ctx.reply(card(title, ['Imezimwa.']));
  }
  return ctx.reply(card(title, [row('Hali', state[key] ? 'IMEWASHWA' : 'IMEZIMWA'), `Tumia ${ctx.prefix}${ctx.cmdName || title.toLowerCase()} on au off`]));
};

module.exports = { wait, num, botNum, quotedOf, mediaFrom, mediaType, isOwner, cmd, toggle, card, row, image, FOOTER, BOT_NAME, OWNER_NAME, OWNER_NUMBER };
