'use strict';
module.exports = {
  name: 'hello',
  alias: ['hi'],
  category: 'Main',
  description: 'Salamu',
  usage: '[jina]',
  run: async ({ reply, text }) => {
    await reply(`Hello ${text || 'rafiki'} ❯`);
  }
};
