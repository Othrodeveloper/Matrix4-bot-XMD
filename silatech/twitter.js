'use strict';
const { mediaCommand } = require('../lib/cmdkit');
module.exports = mediaCommand({
  "name": "twitter",
  "alias": [
    "x",
    "tw"
  ],
  "title": "TWITTER",
  "api": "twitter",
  "limit": 1,
  "description": "Pakua video au picha ya Twitter / X",
  "hint": "<link ya Twitter au X>"
});
