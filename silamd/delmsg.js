'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'delmsg', category: 'Native', description: 'Tuma ujumbe kisha uufute' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const sent = await sock.sendMessage(jid, { text: 'Ujumbe huu utafutwa baada ya sekunde 3' }, { quoted: msg });
  await wait(3000);
  await sock.sendMessage(jid, { delete: sent.key });
});
