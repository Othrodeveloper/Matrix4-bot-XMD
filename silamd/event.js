'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'event', category: 'Tools', group: true, usage: 'Jina | Maelezo | Mahali', description: 'sendEvent: tukio la group' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const [name, description, locationName] = text.split('|').map((x) => x.trim());
  await sock.sendEvent(jid, { name: name || 'Mkutano wa Sila MD', description: description || 'Tukio kutoka silabaileys', locationName: locationName || 'Online' });
});
