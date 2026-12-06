'use strict';
const { fileCommand } = require('../lib/cmdkit');
module.exports = fileCommand({
  "name": "mediafire",
  "alias": [
    "mf"
  ],
  "title": "MEDIAFIRE",
  "api": "mediafire",
  "description": "Pakua faili la MediaFire",
  "hint": "<link ya MediaFire>"
});
