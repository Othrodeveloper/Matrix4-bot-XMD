'use strict';
const { youtubeAudioCommand } = require('../lib/cmdkit');
module.exports = youtubeAudioCommand({
  "name": "ytmp3",
  "alias": [
    "yta"
  ],
  "title": "YTMP3",
  "needsUrl": true,
  "description": "YouTube link kuwa MP3",
  "hint": "<link ya YouTube>"
});
