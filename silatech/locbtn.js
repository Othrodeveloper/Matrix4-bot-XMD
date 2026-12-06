'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'locbtn', category: 'Buttons', description: 'sendButton: kitufe cha kutuma mahali' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await sock.sendButton(jid, {
    text: card('LOCATION', [row('Aina', 'send_location')]),
    footer: FOOTER,
    buttons: [{ location: true, text: 'Tuma Mahali' }, { text: 'Menu', id: `${prefix}menu` }]
  }, { quoted: msg });
});
