'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'btntest', category: 'Interactive', description: 'Tuma aina zote za button moja baada ya nyingine' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const names = ['nbuttons', 'nflow', 'nlist', 'template', 'sbutton', 'slist', 'promo', 'carousel', 'ncards'];
  await reply(card('BTNTEST', [`Inatuma aina ${names.length}.`, 'Zile zitakazoonyesha "Update WhatsApp" hazifai kwa simu yako.']));
  for (const n of names) {
    const c = ctx.commands.find((x) => x.name === n);
    if (!c) continue;
    await reply(`Jaribio: ${n}`);
    await c.run(ctx);
    await wait(1500);
  }
});
