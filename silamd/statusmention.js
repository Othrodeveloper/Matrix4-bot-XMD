'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'statusmention', category: 'Group', group: true, owner: true, usage: '<maelezo>', description: 'sendStatusMention: taja group kwenye status' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const img = image();
  const caption = text || 'Status kutoka silabaileys';
  await sock.sendStatusMention([jid], img ? { image: img, caption } : { text: caption });
  await reply(card('STATUS', ['Status imetumwa na group imetajwa.']));
});
