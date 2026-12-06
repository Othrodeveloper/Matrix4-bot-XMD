'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'audiofooter', category: 'Interactive', usage: '(jibu audio) au <url ya audio>', description: 'Native flow yenye audio kwenye footer' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  let audio = args[0] && /^https?:/i.test(args[0]) ? { url: args[0] } : null;
  if (!audio) {
    const m = await mediaFrom(ctx, ['audio']);
    if (m) audio = m.buffer;
  }
  if (!audio) return reply(card('MATUMIZI', [`${prefix}audiofooter <url ya audio>`, 'Au jibu ujumbe wa audio na command hii.']));
  await sock.sendMessage(jid, {
    text: card('AUDIO FOOTER', [row('Aina', 'audioFooter')]),
    audioFooter: audio,
    nativeFlow: [
      { text: 'Ping', id: `${prefix}ping`, icon: 'review' },
      { text: 'Menu', id: `${prefix}menu`, icon: 'default' }
    ]
  }, { quoted: msg });
});
