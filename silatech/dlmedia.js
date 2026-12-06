'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'dlmedia', category: 'Media', usage: '(jibu media)', description: 'Pakua media kuwa Buffer (downloadMedia)' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const m = await mediaFrom(ctx);
  if (!m) return reply(card('MATUMIZI', [`Jibu picha, video, audio, stika au document na ${prefix}dlmedia`]));
  const ext = (m.mime || '').split('/')[1] ? (m.mime || '').split('/')[1].split(';')[0] : 'bin';
  await reply(card('DLMEDIA', [row('Aina', m.type), row('Mime', m.mime), row('Ukubwa', `${(m.buffer.length / 1024).toFixed(1)} KB`)]));
  await sock.sendMessage(jid, { document: m.buffer, mimetype: m.mime || 'application/octet-stream', fileName: m.name || `media.${ext}` }, { quoted: msg });
});
