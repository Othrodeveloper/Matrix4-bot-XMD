'use strict';
const { fileCommand } = require('../lib/cmdkit');
module.exports = fileCommand({
  "name": "gdrive",
  "alias": [
    "drive"
  ],
  "title": "GDRIVE",
  "api": "gdrive",
  "description": "Pakua faili la Google Drive",
  "hint": "<link ya Google Drive>"
});
