'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'tagall', category: 'Group', group: true, owner: true, usage: '<ujumbe>', description: 'Native mentionAll: @all' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await sock.sendMessage(jid, { text: (text || 'Habari wote') + ' @all', mentionAll: true }, { quoted: msg });
});
