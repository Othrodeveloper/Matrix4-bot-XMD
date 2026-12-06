'use strict';
const { BOT_NAME, FOOTER, image, card, row } = require('../lib/theme');

const ORDER = ['Main', 'Muziki', 'Downloader', 'AI'];
const TITLES = { Main: 'MAIN', Muziki: 'MUZIKI NA YOUTUBE', Downloader: 'DOWNLOADER', AI: 'AI' };

module.exports = {
  name: 'menu',
  alias: ['help', 'cmds'],
  category: 'Main',
  description: 'Orodha ya commands zote',
  usage: '[jina la command]',
  run: async ({ sock, jid, msg, reply, prefix, text, commands, bot }) => {
    const send = (c) => sock.sendMessage(jid, c, { quoted: msg });

    // .menu <command> -> maelezo ya command moja
    const q = text.trim().toLowerCase().replace(prefix, '');
    if (q) {
      const c = commands.find((x) => x.name === q || (x.alias || []).includes(q));
      if (!c) return reply(card('MENU', [`Command "${q}" haipo. Tumia ${prefix}menu`]));
      return reply(card(c.name.toUpperCase(), [
        row('Maelezo', c.description),
        row('Matumizi', `${prefix}${c.name} ${c.usage || ''}`.trim()),
        row('Majina mbadala', (c.alias || []).map((a) => prefix + a).join('  '))
      ]));
    }

    const groups = {};
    for (const c of commands) (groups[c.category || 'Main'] ||= []).push(c.name);
    const cats = [...ORDER.filter((k) => groups[k]), ...Object.keys(groups).filter((k) => !ORDER.includes(k))];

    const head = card(BOT_NAME, [row('Prefix', prefix), row('Hali', bot.status), row('Commands', commands.length)])
      .replace(`\n_${FOOTER}_`, '');
    const body = cats.map((k) =>
      `╭─❮ *${TITLES[k] || k.toUpperCase()}* ❯\n` +
      groups[k].sort().map((n) => `│ ▸ ${prefix}${n}`).join('\n') + '\n╰──────────────'
    ).join('\n');
    const foot = `\nTumia ${prefix}menu <command> kuona maelezo.\n_${FOOTER}_`;

    const img = image();
    const full = `${head}\n${body}${foot}`;
    if (img && full.length <= 1000) return send({ image: img, caption: full });
    if (img) await send({ image: img, caption: head + `\n_${FOOTER}_` });
    await reply(`${body}${foot}`);
  }
};
