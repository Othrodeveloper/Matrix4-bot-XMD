'use strict';
const { aiCommand } = require('../lib/cmdkit');
module.exports = aiCommand({
  "name": "deepseek-flash",
  "alias": [
    "deepseek",
    "deepseekflash"
  ],
  "provider": "deepseek-flash",
  "title": "DEEPSEEK FLASH",
  "hint": "<swali lako>",
  "description": "Uliza DeepSeek Flash"
});
