'use strict';
const { BOT_NAME, image, card, row } = require('../lib/theme');
module.exports = {
  name: 'alive',
  alias: ['status'],
  category: 'Main',
  description: 'Onyesha hali ya bot',
  run: async ({ sock, jid, msg, reply, bot, prefix }) => {
    const up = bot.uptime;
    const t = `${Math.floor(up / 3600)}h ${Math.floor((up % 3600) / 60)}m ${up % 60}s`;
    const caption = card(BOT_NAME, [
      row('Hali', bot.status), row('Uptime', t), row('Channels', (bot.channelJids || []).length),
      row('Menu', `${prefix}menu`)
    ]);
    const img = image();
    if (img) return sock.sendMessage(jid, { image: img, caption }, { quoted: msg });
    await reply(caption);
  }
};
