'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'callme', category: 'Guard', owner: true, description: 'initiateCall/endCall: jaribu simu ya sekunde 10' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const call = await sock.initiateCall(sender, { isVideo: false });
  await reply(card('CALL', ['Simu inapigwa, itakatika baada ya sekunde 10.']));
  setTimeout(() => call.end().catch(() => {}), 10000);
});
