'use strict';
// Server-only settings. Never expose this file through public/.
// Heroku Config Vars, if present, override these values.
module.exports = {
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb+srv://sila_md:sila0022@sila.67mxtd7.mongodb.net/sila_channel_reach?retryWrites=true&w=majority',
  SESSION_SECRET: process.env.SESSION_SECRET || '7d9ae9c60e4ac00ed16d21c1b26afaaa565559e07dceef56cb69535574bb81fd943b819bbc9ccbb044c76b5ccc084744',
  ADMIN_PIN: process.env.ADMIN_PIN || 'sila22',
  NODE_ENV: process.env.NODE_ENV || 'production'
};
