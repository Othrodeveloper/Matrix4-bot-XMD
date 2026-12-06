'use strict';
const { mediaCommand } = require('../lib/cmdkit');
module.exports = mediaCommand({
  "name": "pinterest",
  "alias": [
    "pin",
    "pindl"
  ],
  "title": "PINTEREST",
  "api": "pinterest",
  "limit": 1,
  "description": "Pakua picha au video ya Pinterest",
  "hint": "<link ya Pinterest>"
});
