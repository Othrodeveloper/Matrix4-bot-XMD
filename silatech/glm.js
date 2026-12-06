'use strict';
const { aiCommand } = require('../lib/cmdkit');
module.exports = aiCommand({
  "name": "glm",
  "alias": [
    "chatglm"
  ],
  "provider": "glm",
  "title": "GLM",
  "hint": "<swali lako>",
  "description": "Uliza ChatGLM"
});
