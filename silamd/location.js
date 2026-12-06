'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'location', category: 'Native', description: 'Location message' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await sock.sendMessage(jid, { location: { degreesLatitude: -6.7924, degreesLongitude: 39.2083, name: 'Dar es Salaam' } }, { quoted: msg });
});
