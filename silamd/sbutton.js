'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'sbutton', category: 'Buttons', description: 'sendButton: reply, url na copy' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const img = image();
  await sock.sendButton(jid, {
    title: BOT_NAME,
    text: card('SENDBUTTON', [row('Aina', 'Addons sendButton')]),
    footer: FOOTER,
    ...(img ? { image: img } : {}),
    buttons: [
      { text: 'Ping', id: `${prefix}ping` },
      { text: 'Tovuti', url: 'https://silatech.site' },
      { text: 'Nakili Code', copy: 'MATRIX4' }
    ]
  }, { quoted: msg });
});
