'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'slist', category: 'Buttons', description: 'sendButton yenye list (sections)' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await sock.sendButton(jid, {
    text: card('LIST', [row('Aina', 'sendButton sections')]),
    footer: FOOTER,
    buttonText: 'Chagua',
    sections: [{
      title: 'Commands',
      rows: [
        { title: 'Ping', description: 'Pima kasi', id: `${prefix}ping` },
        { title: 'Menu', description: 'Orodha yote', id: `${prefix}menu` },
        { title: 'Baileys', description: 'Features za silabaileys', id: `${prefix}baileys` }
      ]
    }]
  }, { quoted: msg });
});
