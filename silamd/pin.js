'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'pin', category: 'Native', group: true, owner: true, usage: '(jibu ujumbe)', description: 'Pin ujumbe uliojibiwa kwa siku 1' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const q = quotedOf(ctx);
  if (!q) return reply(card('MATUMIZI', [`Jibu ujumbe na ${prefix}pin`]));
  await sock.sendMessage(jid, { pin: q.key, time: 86400, type: 1 });
});
