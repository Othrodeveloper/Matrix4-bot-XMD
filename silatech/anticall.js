'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'anticall', category: 'Guard', owner: true, usage: 'on | off', description: 'enableAntiCall: kataa simu zinazoingia' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await toggle(ctx, 'anticall', 'ANTICALL', (o) => sock.enableAntiCall(o), { enabled: true, autoBlock: false, warningText: 'Bot hii haipokei simu.' });
});
