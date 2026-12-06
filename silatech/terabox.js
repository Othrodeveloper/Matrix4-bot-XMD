'use strict';
const { fileCommand } = require('../lib/cmdkit');
module.exports = fileCommand({
  "name": "terabox",
  "alias": [
    "tb"
  ],
  "title": "TERABOX",
  "api": "terabox",
  "description": "Pakua faili la Terabox",
  "hint": "<link ya Terabox>"
});
