'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'nlist', category: 'Interactive', description: 'Native list menu (chat binafsi tu)' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  if (isGroup) return reply(card('LIST', ['Native list inafanya kazi kwenye chat binafsi tu. Tumia ' + prefix + 'slist kwenye group.']));
  await sock.sendMessage(jid, {
    text: card('LIST', [row('Aina', 'Native list')]),
    footer: FOOTER,
    buttonText: 'Chagua',
    title: BOT_NAME,
    sections: [
      { title: 'Main', rows: [
        { title: 'Ping', description: 'Pima kasi', rowId: `${prefix}ping` },
        { title: 'Menu', description: 'Orodha yote', rowId: `${prefix}menu` }
      ] },
      { title: 'Silabaileys', rows: [
        { title: 'Baileys', description: 'Features zote', rowId: `${prefix}baileys` },
        { title: 'Button test', description: 'Jaribu aina zote', rowId: `${prefix}btntest` }
      ] }
    ]
  }, { quoted: msg });
});
