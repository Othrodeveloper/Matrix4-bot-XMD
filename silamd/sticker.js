'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'sticker', alias: ['s'], category: 'Media', usage: '(jibu picha)', description: 'Picha kuwa stika (sendImageAsSticker)' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const m = await mediaFrom(ctx, ['image']);
  if (!m) return reply(card('MATUMIZI', [`Jibu picha na ${prefix}sticker`]));
  await sock.sendImageAsSticker(jid, m.buffer, { quoted: msg });
});
