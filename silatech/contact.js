'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, OWNER_NAME, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'contact', category: 'Tools', usage: 'Jina | namba', description: 'sendContactCard: kadi ya mawasiliano' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const [name, number] = text.split('|').map((x) => x.trim());
  await sock.sendContactCard(jid, [{ name: name || OWNER_NAME, number: (number || botNum(ctx)).replace(/\D/g, ''), org: BOT_NAME }]);
});
