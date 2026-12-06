# MATRIX4-XMD

A small WhatsApp pairing bot with `.ping` and `.alive`, MongoDB-backed Baileys authentication, and a pairing website in `sila/`.

**Important:** This release does **not** automatically react to WhatsApp Channel posts. It does not claim to have sent reactions. Channel event/reaction support must be verified separately using authorized functionality.

## Heroku

Set these Config Vars: `MONGODB_URI`, `ADMIN_PIN`, `SESSION_SECRET` (at least 32 characters). Optionally set `CHANNEL_JIDS` (comma separated), `OWNER_NUMBER`, `OWNER_NAME`, `BOT_NAME`, `BOT_IMAGE_URL`.

Use a fresh MongoDB database password; a password previously pasted into chat should be rotated. Never commit `.env` or session data. Set a strong, unique admin PIN/password rather than a short default.

Start: `npm start`. The app binds to Heroku's `PORT`. Open the root URL, log in, and enter the phone number in international format without `+`.

Pairing codes may take a moment. After pairing, sessions persist in the `sila_channel_mini` MongoDB database. Use one Heroku web dyno to avoid competing connections. This is a starter implementation; pairing behavior can vary across Baileys versions.

## Files
- `index.js`: web server and admin API
- `silamd/mongoAuth.js`: MongoDB-backed credentials and Signal keys
- `silamd/bot.js`: WhatsApp connection, reconnect, `.ping`, `.alive`
- `sila/index.html`: admin pairing UI

Powered By CYBER MATRIX4
