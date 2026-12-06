'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'template', category: 'Interactive', description: 'Hydrated template buttons' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const img = image();
  const base = {
    title: BOT_NAME,
    footer: FOOTER,
    templateButtons: [
      { text: 'Ping', id: `${prefix}ping` },
      { text: 'Tovuti', url: 'https://silatech.site' },
      { text: 'Piga Simu', call: botNum(ctx) }
    ]
  };
  const body = card('TEMPLATE', [row('Aina', 'Hydrated template')]);
  await sock.sendMessage(jid, img ? { image: img, caption: body, ...base } : { text: body, ...base }, { quoted: msg });
});
