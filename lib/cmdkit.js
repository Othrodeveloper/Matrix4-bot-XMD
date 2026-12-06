'use strict';
// Viwanda vya commands. Kila faili la silatech/ linaita kimoja cha hivi.
// Provider (lib/provider.mjs) ni ESM, kwa hiyo inaitwa kwa import() ya kawaida.
const path = require('path');
const { card, row } = require('./theme');

let _p;
const getProvider = () => {
  if (!_p) _p = import('./provider.mjs').catch((e) => { _p = null; throw e; });
  return _p;
};

// ---------- vifaa vidogo ----------
const unwrap = (m) => {
  while (m && (m.ephemeralMessage || m.viewOnceMessage || m.documentWithCaptionMessage)) {
    m = (m.ephemeralMessage || m.viewOnceMessage || m.documentWithCaptionMessage).message;
  }
  return m || {};
};
function quotedText(msg) {
  const q = unwrap(msg?.message)?.extendedTextMessage?.contextInfo?.quotedMessage;
  const u = unwrap(q);
  return String(u.conversation || u.extendedTextMessage?.text || u.imageMessage?.caption || u.videoMessage?.caption || '').trim();
}
const firstUrl = (s) => (String(s || '').match(/https?:\/\/\S+/i) || [])[0] || '';
const input = (ctx) => (ctx.text || quotedText(ctx.msg) || '').trim();

const MIME = {
  zip: 'application/zip', rar: 'application/vnd.rar', '7z': 'application/x-7z-compressed',
  apk: 'application/vnd.android.package-archive', pdf: 'application/pdf', txt: 'text/plain',
  mp4: 'video/mp4', mkv: 'video/x-matroska', mp3: 'audio/mpeg', m4a: 'audio/mp4',
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif',
  doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
};
const extOf = (n) => (String(n).match(/\.([a-z0-9]{2,5})$/i) || [])[1]?.toLowerCase() || '';
const cleanName = (s) => String(s || '').replace(/[\\/:*?"<>|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);

const usage = (ctx, name, hint) =>
  ctx.reply(card('MATUMIZI', [`${ctx.prefix}${name} ${hint}`]));
const failMsg = (ctx, why = 'Imeshindwa kupata majibu kutoka kwa providers zote. Jaribu tena baadaye.') =>
  ctx.reply(card('IMESHINDIKANA', [why]));
const waitMsg = (ctx, title) => ctx.reply(card(title, ['Inafanya kazi, subiri kidogo ...']));

// Kila command inapita hapa: makosa yanakamatwa, mtumiaji anapata ujumbe safi.
function wrap(name, handler) {
  return async (ctx) => {
    try { await handler(ctx); }
    catch (e) {
      console.error(`Command "${name}" failed:`, e.message);
      const hint = e.code === 'ERR_MODULE_NOT_FOUND' ? 'Faili la provider au package haipo kwenye server.' : 'Kuna hitilafu, jaribu tena.';
      await ctx.reply(card('HITILAFU', [hint])).catch(() => {});
    }
  };
}

// ---------- kutuma ----------
const send = (ctx, content) => ctx.sock.sendMessage(ctx.jid, content, { quoted: ctx.msg });

function sendItem(ctx, it, caption) {
  if (it.type === 'image') return send(ctx, { image: it.buffer, caption });
  if (it.type === 'audio') return send(ctx, { audio: it.buffer, mimetype: 'audio/mpeg' });
  return send(ctx, { video: it.buffer, mimetype: 'video/mp4', caption });
}

async function sendAudioWithCard(ctx, meta, buffer, fallbackName) {
  const caption = card(String(fallbackName).toUpperCase(), [
    row('Jina', meta.title), row('Msanii', meta.channel), row('Muda', meta.duration), row('Chanzo', meta.provider)
  ]);
  let carded = false;
  if (meta.thumbnail) {
    try { await send(ctx, { image: { url: meta.thumbnail }, caption }); carded = true; } catch { /* tuma maandishi */ }
  }
  if (!carded) await ctx.reply(caption);
  await send(ctx, {
    audio: buffer, mimetype: 'audio/mpeg',
    fileName: `${cleanName(meta.title) || fallbackName}.mp3`
  });
}

// ---------- viwanda ----------
const base = (o, category) => ({
  name: o.name, alias: o.alias || [], category, description: o.description, usage: o.hint || ''
});

// URL -> picha/video moja au zaidi (ig, fb, tiktok, twitter, pinterest)
function mediaCommand(o) {
  return {
    ...base(o, 'Downloader'),
    run: wrap(o.name, async (ctx) => {
      const url = firstUrl(input(ctx));
      if (!url) return usage(ctx, o.name, o.hint);
      const P = await getProvider();
      await waitMsg(ctx, o.title);
      const r = await P.downloadMedia(o.api, url, { limit: o.limit || 1 });
      if (!r?.accepted?.length) return failMsg(ctx);
      const cap = card(o.title, [row('Jina', r.title), row('Chanzo', r.provider)]);
      let first = true;
      for (const it of r.accepted) {
        await sendItem(ctx, it, first ? cap : '');
        first = false;
      }
    })
  };
}

// URL -> faili (gdrive, mediafire, terabox, github): inatumwa kama document kwa link
function fileCommand(o) {
  return {
    ...base(o, 'Downloader'),
    run: wrap(o.name, async (ctx) => {
      const url = firstUrl(input(ctx));
      if (!url) return usage(ctx, o.name, o.hint);
      const P = await getProvider();
      await waitMsg(ctx, o.title);
      const meta = await P.getMedia(o.api, url);
      const link = meta?.download || meta?.items?.[0]?.url;
      if (!link) return failMsg(ctx);
      let fileName = cleanName(meta.title) || cleanName(decodeURIComponent(path.basename(link.split('?')[0]))) || o.name;
      if (!extOf(fileName)) fileName += `.${extOf(link.split('?')[0]) || o.defaultExt || 'bin'}`;
      const caption = card(o.title, [row('Faili', fileName), row('Chanzo', meta.provider)]);
      try {
        await send(ctx, { document: { url: link }, fileName, mimetype: MIME[extOf(fileName)] || 'application/octet-stream', caption });
      } catch (e) {
        console.error(`Command "${o.name}" send failed:`, e.message);
        await ctx.reply(card(o.title, ['Faili ni kubwa au haikutumwa. Pakua kwa link:', link]));
      }
    })
  };
}

// URL ya Spotify / Apple Music / SoundCloud, au jina la Spotify -> audio
function audioApiCommand(o) {
  return {
    ...base(o, 'Muziki'),
    run: wrap(o.name, async (ctx) => {
      const q = input(ctx);
      if (!q || (o.needsUrl && !firstUrl(q))) return usage(ctx, o.name, o.hint);
      const P = await getProvider();
      await waitMsg(ctx, o.title);
      const meta = await P.runProviders(o.api, o.needsUrl ? firstUrl(q) : q, {
        accept: (m) => P.fetchBuffer(m.download, { timeout: 120000, maxBytes: 60 * 1024 * 1024 }).catch(() => null)
      });
      if (!meta) return failMsg(ctx);
      await sendAudioWithCard(ctx, meta, meta.accepted, o.name);
    })
  };
}

// YouTube audio: jina au URL (play) / URL tu (ytmp3)
function youtubeAudioCommand(o) {
  return {
    ...base(o, 'Muziki'),
    run: wrap(o.name, async (ctx) => {
      const q = input(ctx);
      if (!q || (o.needsUrl && !firstUrl(q))) return usage(ctx, o.name, o.hint);
      const P = await getProvider();
      await waitMsg(ctx, o.title);
      const r = await P.downloadAudio(o.needsUrl ? firstUrl(q) : q);
      if (!r) return failMsg(ctx);
      await sendAudioWithCard(ctx, r.meta, r.buffer, o.name);
    })
  };
}

// YouTube video: jina au URL (video) / URL tu (ytmp4)
function youtubeVideoCommand(o) {
  return {
    ...base(o, 'Muziki'),
    run: wrap(o.name, async (ctx) => {
      const q = input(ctx);
      if (!q || (o.needsUrl && !firstUrl(q))) return usage(ctx, o.name, o.hint);
      const P = await getProvider();
      await waitMsg(ctx, o.title);
      const r = await P.downloadVideo(o.needsUrl ? firstUrl(q) : q);
      if (!r) return failMsg(ctx);
      const caption = card(o.title, [row('Jina', r.meta.title), row('Chaneli', r.meta.channel), row('Muda', r.meta.duration), row('Chanzo', r.meta.provider)]);
      await send(ctx, { video: r.buffer, mimetype: 'video/mp4', caption });
    })
  };
}

// Provider MOJA ya AI = command moja. AI_FALLBACK=1 inaruhusu mnyororo mzima ikishindwa.
function aiCommand(o) {
  return {
    ...base(o, 'AI'),
    run: wrap(o.name, async (ctx) => {
      let q = input(ctx);
      if (!q) return usage(ctx, o.name, o.hint || '<swali lako>');
      const P = await getProvider();
      let media;
      if (o.media) { // gpt5 / askgpt5 zinakubali link ya picha
        media = firstUrl(q) || undefined;
        if (media) q = q.replace(media, '').trim() || 'Elezea picha hii';
      }
      let text = o.provider ? await P.callSilaProvider(o.provider, q, { media }) : null;
      if (!text && (!o.provider || process.env.AI_FALLBACK === '1')) {
        text = await P.askAI(q, { prefer: o.provider, media });
      }
      if (!text) return failMsg(ctx, `Provider ya ${o.name} haijajibu. Jaribu tena au tumia ${ctx.prefix}ai.`);
      await ctx.reply(`╭─❮ *${o.title}* ❯\n╰──────────────\n\n${text}\n\n_Powered By CYBER MATRIX4_`);
    })
  };
}

// Utafutaji wa YouTube
function searchCommand(o) {
  return {
    ...base(o, 'Muziki'),
    run: wrap(o.name, async (ctx) => {
      const q = input(ctx);
      if (!q) return usage(ctx, o.name, o.hint);
      const P = await getProvider();
      const list = await P.searchYouTube(q, 8);
      if (!list.length) return failMsg(ctx, 'Hakuna matokeo.');
      const lines = list.map((v, i) => `*${i + 1}.* ${v.title}\n     ${v.channelTitle}  ┃  ${v.duration}\n     ${v.url}`);
      await ctx.reply(card(o.title, [`Matokeo ya: ${q}`]) + '\n\n' + lines.join('\n\n') +
        `\n\nTumia ${ctx.prefix}play au ${ctx.prefix}video kupakua.`);
    })
  };
}

module.exports = {
  getProvider, wrap, quotedText, firstUrl, input, usage, failMsg,
  mediaCommand, fileCommand, audioApiCommand, youtubeAudioCommand, youtubeVideoCommand, aiCommand, searchCommand
};
