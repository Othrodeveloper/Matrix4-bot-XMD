'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'codeblock', category: 'Media', description: 'Ujumbe wenye code block (native)' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await sock.sendMessage(jid, {
    disclaimerText: 'Code Block',
    headerText: '## Mfano',
    contentText: '---',
    code: "console.log('Habari kutoka Sila MD');",
    language: 'javascript',
    footerText: FOOTER
  }, { quoted: msg });
});
