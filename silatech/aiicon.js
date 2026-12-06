'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'aiicon', category: 'Native', description: 'Ujumbe wenye alama ya AI (chat binafsi)' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  if (isGroup) return reply(card('AI ICON', ['Inafanya kazi kwenye chat binafsi tu.']));
  const img = image();
  await sock.sendMessage(jid, img ? { image: img, caption: 'Ujumbe wenye alama ya AI', ai: true } : { text: 'Ujumbe wenye alama ya AI', ai: true }, { quoted: msg });
});
