'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'catalog', category: 'Buttons', usage: '[namba ya biashara]', description: 'sendCatalog: kitufe cha katalogi' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const phone = (args[0] || botNum(ctx)).replace(/\D/g, '');
  const img = image();
  await sock.sendCatalog(jid, {
    title: 'Katalogi',
    text: 'Tazama bidhaa zetu hapa chini.',
    phone,
    ...(img ? { image: img } : {})
  }, { quoted: msg });
});
