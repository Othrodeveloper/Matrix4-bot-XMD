'use strict';
const { mediaCommand } = require('../lib/cmdkit');
module.exports = mediaCommand({
  "name": "facebook",
  "alias": [
    "fb",
    "fbdl"
  ],
  "title": "FACEBOOK",
  "api": "facebook",
  "limit": 1,
  "description": "Pakua video ya Facebook (HD kwanza)",
  "hint": "<link ya Facebook>"
});
