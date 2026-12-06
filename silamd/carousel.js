'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'carousel', category: 'Buttons', description: 'sendCarousel: kadi za kuteleza' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const img = image();
  const card1 = (n) => ({
    title: `Kadi ${n}`,
    body: 'Imetumwa na silabaileys',
    ...(img ? { image: img } : {}),
    buttons: [{ text: 'Tovuti', url: 'https://silatech.site' }, { text: 'Ping', id: `${prefix}ping` }]
  });
  await sock.sendCarousel(jid, { text: card('CAROUSEL', [row('Aina', 'sendCarousel')]), footer: FOOTER, cards: [card1(1), card1(2), card1(3)] }, { quoted: msg });
});
