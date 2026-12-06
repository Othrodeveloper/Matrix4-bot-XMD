'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'promo', category: 'Buttons', description: 'sendButton yenye promo na countdown' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await sock.sendButton(jid, {
    title: BOT_NAME,
    text: card('PROMO', [row('Ofa', 'Muda mfupi'), row('Code', 'MATRIX4')]),
    footer: FOOTER,
    promo: { text: 'Ofa ya saa 1', code: 'MATRIX4', time: '3600', url: 'https://silatech.site' },
    buttons: [{ text: 'Menu', id: `${prefix}menu` }]
  }, { quoted: msg });
});
