'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'spoiler', category: 'Native', description: 'Picha ya spoiler' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const img = image();
  if (!img) throw new Error('Picha ya bot (assets/bot.jpg) haipo.');
  await sock.sendMessage(jid, { image: img, caption: 'Spoiler', spoiler: true });
});
