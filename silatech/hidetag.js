'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'hidetag', category: 'Group', group: true, owner: true, usage: '<ujumbe>', description: 'mentionAll: taja wote bila kuonyesha' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await sock.mentionAll(jid, text || 'Habari wote', { quoted: msg });
});
