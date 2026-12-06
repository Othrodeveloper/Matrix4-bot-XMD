'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'editmsg', category: 'Native', description: 'Tuma ujumbe kisha uhariri' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const sent = await sock.sendMessage(jid, { text: 'Ujumbe wa kwanza' }, { quoted: msg });
  await wait(1500);
  await sock.sendMessage(jid, { text: 'Ujumbe umehaririwa', edit: sent.key });
});
