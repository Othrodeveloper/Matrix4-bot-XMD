'use strict';
const { aiCommand } = require('../lib/cmdkit');
module.exports = aiCommand({
  "name": "gpt5",
  "alias": [
    "gpt",
    "chatgpt"
  ],
  "provider": "gpt5",
  "title": "GPT5",
  "hint": "<swali lako>",
  "media": true,
  "description": "Uliza GPT-5 (unaweza kuweka link ya picha)"
});
