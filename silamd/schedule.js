'use strict';
const { cmd, card, row, image, FOOTER, BOT_NAME, wait, botNum, mediaFrom, quotedOf, toggle } = require('../lib/silakit');
module.exports = cmd({ name: 'schedule', category: 'Group', usage: '<muda> <ujumbe>  mfano 5m Habari', owner: true, description: 'scheduleMessage: tuma ujumbe baadaye' }, async (ctx) => {
  const { sock, jid, msg, prefix, reply, args, text, isGroup, sender } = ctx;
  const when = args[0];
  const body = args.slice(1).join(' ');
  if (!when || !body) return reply(card('MATUMIZI', [`${prefix}schedule 5m Habari`, '1m = dakika, 3h = siku, 10d = sekunde']));
  const job = sock.scheduleMessage(jid, { text: body }, when);
  await reply(card('SCHEDULE', [row('Itatumwa', job.executeAt.toLocaleString('en-GB')), row('Ujumbe', body)]));
});
