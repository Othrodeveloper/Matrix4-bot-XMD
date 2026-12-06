'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'vsticker', category: 'Media', usage: '(jibu video/gif)', description: 'Video kuwa stika inayosogea (sendVideoAsSticker)' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const m = await mediaFrom(ctx, ['video']);
  if (!m) return reply(card('MATUMIZI', [`Jibu video na ${prefix}vsticker`]));
  await sock.sendVideoAsSticker(jid, m.buffer, { quoted: msg });
});
