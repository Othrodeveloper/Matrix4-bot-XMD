'use strict';
const { aiCommand } = require('../lib/cmdkit');
module.exports = aiCommand({
  "name": "chat",
  "alias": [],
  "provider": "chat",
  "title": "CHAT",
  "hint": "<swali lako>",
  "description": "Mazungumzo ya AI (Sila Chat)"
});
