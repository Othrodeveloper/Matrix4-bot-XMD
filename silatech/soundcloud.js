'use strict';
const { audioApiCommand } = require('../lib/cmdkit');
module.exports = audioApiCommand({
  "name": "soundcloud",
  "alias": [
    "sc"
  ],
  "title": "SOUNDCLOUD",
  "api": "soundcloud",
  "needsUrl": true,
  "description": "SoundCloud link kuwa MP3",
  "hint": "<link ya SoundCloud>"
});
