'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'album', category: 'Media', usage: '[url1 url2 ...]', description: 'sendAlbum: picha/video kwenye album' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const urls = args.filter((a) => /^https?:/i.test(a));
  let items;
  if (urls.length >= 2) items = urls.map((u) => ({ image: { url: u } }));
  else {
    const img = image();
    if (!img) return reply(card('MATUMIZI', [`${prefix}album <url1> <url2>`]));
    items = [{ image: img }, { image: img }, { image: img }];
  }
  await sock.sendAlbum(jid, items, { caption: 'Album kutoka silabaileys', quoted: msg });
});
