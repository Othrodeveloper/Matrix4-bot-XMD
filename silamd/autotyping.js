'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'autotyping', category: 'Guard', owner: true, usage: 'on | off', description: 'enableAutoTyping: onyesha "anaandika"' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await toggle(ctx, 'autotyping', 'AUTOTYPING', (o) => sock.enableAutoTyping(o), { enabled: true, durationMs: 1500, autoRead: false });
});
