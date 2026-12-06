'use strict';
const { aiCommand } = require('../lib/cmdkit');
module.exports = aiCommand({
  "name": "gemini",
  "alias": [
    "bard"
  ],
  "provider": "gemini",
  "title": "GEMINI",
  "hint": "<swali lako>",
  "description": "Uliza Gemini"
});
