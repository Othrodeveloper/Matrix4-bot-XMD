'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'stickerpack', category: 'Media', usage: '<url3 za webp> au (jibu sticker)', description: 'sendStickerPack: paketi ya stika' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const urls = args.filter((a) => /^https?:/i.test(a));
  let stickers = urls.map((u) => ({ url: u }));
  if (stickers.length < 3) {
    const m = await mediaFrom(ctx, ['sticker']);
    if (m) stickers = [m.buffer, m.buffer, m.buffer];
  }
  if (stickers.length < 3) return reply(card('MATUMIZI', [`${prefix}stickerpack <url1> <url2> <url3>`, 'Au jibu sticker na command hii.', 'Stika lazima ziwe webp, angalau 3.']));
  await sock.sendStickerPack(jid, { name: 'MATRIX4-XMD Pack', publisher: 'CYBER MATRIX4', description: 'Sticker pack by silabaileys', stickers }, { quoted: msg });
});
