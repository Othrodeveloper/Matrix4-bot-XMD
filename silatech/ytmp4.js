'use strict';
const { youtubeVideoCommand } = require('../lib/cmdkit');
module.exports = youtubeVideoCommand({
  "name": "ytmp4",
  "alias": [
    "ytv"
  ],
  "title": "YTMP4",
  "needsUrl": true,
  "description": "YouTube link kuwa video MP4",
  "hint": "<link ya YouTube>"
});
