'use strict';
const { audioApiCommand } = require('../lib/cmdkit');
module.exports = audioApiCommand({
  "name": "spotify",
  "alias": [],
  "title": "SPOTIFY",
  "api": "spotify",
  "needsUrl": true,
  "description": "Spotify link kuwa MP3",
  "hint": "<link ya Spotify>"
});
