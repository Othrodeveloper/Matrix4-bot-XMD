'use strict';
const { aiCommand } = require('../lib/cmdkit');
module.exports = aiCommand({
  "name": "story",
  "alias": [],
  "provider": "story",
  "title": "STORY",
  "hint": "<wazo la hadithi>",
  "description": "Tunga hadithi kwa AI"
});
