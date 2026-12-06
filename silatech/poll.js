'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'poll', category: 'Tools', usage: 'Swali | chaguo1 | chaguo2 | ...', description: 'sendPoll: kura' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const parts = text.split('|').map((x) => x.trim()).filter(Boolean);
  const name = parts[0] || 'Bot ni bora?';
  const values = parts.length > 2 ? parts.slice(1) : ['Ndiyo', 'Hapana', 'Sijui'];
  await sock.sendPoll(jid, { name, values, selectableCount: 1 });
});
