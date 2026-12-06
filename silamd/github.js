'use strict';
const { fileCommand } = require('../lib/cmdkit');
module.exports = fileCommand({
  "name": "github",
  "alias": [
    "gitdl"
  ],
  "title": "GITHUB",
  "api": "github",
  "defaultExt": "zip",
  "description": "Pakua repo ya GitHub kama zip",
  "hint": "<link ya repo ya GitHub>"
});
