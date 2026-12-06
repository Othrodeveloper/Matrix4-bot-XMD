'use strict';
const { mediaCommand } = require('../lib/cmdkit');
module.exports = mediaCommand({
  "name": "tiktok",
  "alias": [
    "tt",
    "ttdl"
  ],
  "title": "TIKTOK",
  "api": "tiktok",
  "limit": 1,
  "description": "Pakua video ya TikTok bila watermark",
  "hint": "<link ya TikTok>"
});
