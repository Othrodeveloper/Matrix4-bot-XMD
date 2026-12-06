'use strict';
const { mediaCommand } = require('../lib/cmdkit');
module.exports = mediaCommand({
  "name": "instagram",
  "alias": [
    "ig",
    "igdl"
  ],
  "title": "INSTAGRAM",
  "api": "instagram",
  "limit": 6,
  "description": "Pakua post, reel au carousel ya Instagram",
  "hint": "<link ya Instagram>"
});
