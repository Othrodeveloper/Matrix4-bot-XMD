'use strict';
const { aiCommand } = require('../lib/cmdkit');
module.exports = aiCommand({
  "name": "ai",
  "alias": [
    "ask",
    "sila"
  ],
  "provider": null,
  "title": "AI",
  "hint": "<swali lako>",
  "description": "Uliza AI, providers zote zinajaribiwa kwa mpangilio"
});
