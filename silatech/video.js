'use strict';
const { youtubeVideoCommand } = require('../lib/cmdkit');
module.exports = youtubeVideoCommand({
  "name": "video",
  "alias": [],
  "title": "VIDEO",
  "description": "Pakua video ya YouTube kwa jina au link",
  "hint": "<jina la video au link>"
});
