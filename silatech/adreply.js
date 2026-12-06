'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'adreply', category: 'Native', description: 'External ad reply' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const img = image();
  await sock.sendMessage(jid, {
    text: 'External Ad Reply',
    externalAdReply: { title: BOT_NAME, body: 'CYBER MATRIX4', ...(img ? { thumbnail: img } : {}), largeThumbnail: false, url: 'https://silatech.site' }
  }, { quoted: msg });
});
