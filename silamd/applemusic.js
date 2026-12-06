'use strict';
const { audioApiCommand } = require('../lib/cmdkit');
module.exports = audioApiCommand({
  "name": "applemusic",
  "alias": [
    "am"
  ],
  "title": "APPLEMUSIC",
  "api": "applemusic",
  "needsUrl": true,
  "description": "Apple Music link kuwa MP3",
  "hint": "<link ya Apple Music>"
});
