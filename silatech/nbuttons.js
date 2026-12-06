'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'nbuttons', category: 'Interactive', description: 'Native buttons (buttons[])' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await sock.sendMessage(jid, {
    text: card('BUTTONS', [row('Aina', 'Native buttons'), row('Bot', BOT_NAME)]),
    footer: FOOTER,
    buttons: [
      { text: 'Ping', id: `${prefix}ping` },
      { text: 'Menu', id: `${prefix}menu` }
    ]
  }, { quoted: msg });
});
