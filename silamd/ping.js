'use strict';
const { BOT_NAME, FOOTER, card, row, image } = require('../lib/theme');
module.exports = {
  name: 'ping',
  alias: [],
  category: 'Main',
  description: 'Pima kasi ya bot',
  run: async ({ sock, jid, msg, prefix, reply, latency }) => {
    const text = card('PONG', [row('Kasi', `${latency}ms`), row('Bot', BOT_NAME)]);
    try {
      const img = image();
      const base = {
        footer: FOOTER,
        nativeFlow: [
          { text: 'Menu', id: `${prefix}menu` },
          { text: 'Baileys', id: `${prefix}baileys` },
          { text: 'Tovuti', url: 'https://silatech.site' }
        ]
      };
      await sock.sendMessage(jid, img ? { image: img, caption: text, ...base } : { text, ...base }, { quoted: msg });
    } catch (e) {
      console.error('ping buttons failed:', e.message);
      await reply(text);
    }
  }
};
