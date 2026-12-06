'use strict';
const { searchCommand } = require('../lib/cmdkit');
module.exports = searchCommand({
  "name": "yts",
  "alias": [
    "ytsearch"
  ],
  "title": "YTS",
  "description": "Tafuta video za YouTube",
  "hint": "<unachotafuta>"
});
