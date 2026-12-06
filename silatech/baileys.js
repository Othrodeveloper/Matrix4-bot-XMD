'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'baileys', alias: ['silabaileys'], category: 'Main', description: 'Orodha ya features zote za silabaileys' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const groups = {};
  for (const c of ctx.commands) if (['Interactive', 'Buttons', 'Media', 'Tools', 'Group', 'Guard', 'Native'].includes(c.category)) (groups[c.category] ||= []).push(c.name);
  const body = Object.keys(groups).map((k) =>
    `╭─❮ *${k.toUpperCase()}* ❯\n` + groups[k].sort().map((n) => `│ ▸ ${prefix}${n}`).join('\n') + '\n╰──────────────').join('\n');
  const img = image();
  const head = card('SILABAILEYS', [row('Package', '@silatech/baileys'), row('Features', Object.values(groups).flat().length)]).replace(`\n_${FOOTER}_`, '');
  const full = `${head}\n${body}\n_${FOOTER}_`;
  if (img && full.length <= 1000) return sock.sendMessage(jid, { image: img, caption: full }, { quoted: msg });
  await reply(full);
});
