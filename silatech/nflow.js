'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'nflow', category: 'Interactive', description: 'Native flow: reply, call, copy, url, list na offer' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const img = image();
  const base = {
    footer: FOOTER,
    offerText: 'Ofa Maalum',
    offerCode: 'MATRIX4',
    offerUrl: 'https://silatech.site',
    offerExpiration: Date.now() + 3600000,
    nativeFlow: [
      { text: 'Ping', id: `${prefix}ping` },
      { text: 'Piga Simu', call: botNum(ctx) },
      { text: 'Nakili Code', copy: 'MATRIX4' },
      { text: 'Tovuti', url: 'https://silatech.site', useWebview: true },
      { text: 'Chagua', sections: [{
        title: 'Commands',
        rows: [
          { header: '', title: 'Ping', description: 'Pima kasi', id: `${prefix}ping` },
          { header: '', title: 'Menu', description: 'Orodha yote', id: `${prefix}menu` }
        ]
      }] }
    ]
  };
  const body = card('NATIVE FLOW', [row('Aina', 'Interactive'), row('Bot', BOT_NAME)]);
  await sock.sendMessage(jid, img ? { image: img, caption: body, ...base } : { text: body, ...base }, { quoted: msg });
});
