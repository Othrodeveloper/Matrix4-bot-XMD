'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'ncards', category: 'Interactive', description: 'Native carousel (cards[])' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const img = image();
  if (!img) throw new Error('Picha ya bot (assets/bot.jpg) haipo.');
  const mk = (n) => ({
    image: img,
    caption: `Kadi ${n}`,
    footer: FOOTER,
    nativeFlow: [{ text: 'Tovuti', url: 'https://silatech.site' }, { text: 'Ping', id: `${prefix}ping` }]
  });
  await sock.sendMessage(jid, {
    text: card('CARDS', [row('Aina', 'Native carousel')]),
    footer: FOOTER,
    cards: [mk(1), mk(2), mk(3)]
  }, { quoted: msg });
});
