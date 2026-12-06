'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'antidelete', category: 'Guard', owner: true, usage: 'on | off', description: 'enableAntiDelete: rudisha ujumbe uliofutwa' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await toggle(ctx, 'antidelete', 'ANTIDELETE', (o) => sock.enableAntiDelete(o), { forwardTo: null });
});
