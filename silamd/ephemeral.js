'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'ephemeral', category: 'Native', description: 'Ujumbe wa ephemeral' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await sock.sendMessage(jid, { text: 'Ujumbe wa ephemeral', ephemeral: true });
});
