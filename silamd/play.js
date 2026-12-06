'use strict';
const { youtubeAudioCommand } = require('../lib/cmdkit');
module.exports = youtubeAudioCommand({
  "name": "play",
  "alias": [
    "song"
  ],
  "title": "PLAY",
  "description": "Pakua wimbo wa YouTube kwa jina au link",
  "hint": "<jina la wimbo au link ya YouTube>"
});
