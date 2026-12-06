'use strict';
const { audioApiCommand } = require('../lib/cmdkit');
module.exports = audioApiCommand({
  "name": "spotifyplay",
  "alias": [
    "splay"
  ],
  "title": "SPOTIFYPLAY",
  "api": "spotifyplay",
  "description": "Tafuta wimbo Spotify kwa jina kisha upakue",
  "hint": "<jina la wimbo>"
});
