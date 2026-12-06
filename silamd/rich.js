'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'rich', category: 'Media', description: 'sendRichMessage: text, jedwali, code na LaTeX' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  await sock.sendRichMessage(jid, {
    blocks: [
      { type: 'text', text: 'Rich message kutoka silabaileys' },
      { type: 'table', title: 'Features', headers: ['Feature', 'Command'], rows: [['Buttons', `${prefix}sbutton`], ['Carousel', `${prefix}carousel`], ['Album', `${prefix}album`]] },
      { type: 'code', language: 'javascript', code: "console.log('Sila MD');" },
      { type: 'latex', expression: 'E = mc^2' }
    ]
  }, { quoted: msg });
});
