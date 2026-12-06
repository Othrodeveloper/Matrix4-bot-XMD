'use strict';
// Muonekano wa bot: jina, picha, na muundo wa ujumbe. Alama tu, hakuna emoji.
const fs = require('fs');
const path = require('path');
const axios = require('axios');

const BOT_NAME = process.env.BOT_NAME || 'MATRIX4-XMD';
const OWNER_NAME = process.env.OWNER_NAME || 'CYBER MATRIX4';
const OWNER_NUMBER = process.env.OWNER_NUMBER || '255674017300';
const FOOTER = `Powered By ${OWNER_NAME}`;
const IMG_URL = process.env.BOT_IMAGE_URL || 'https://i.ibb.co/sJPbYy1k/upload-1795538091082-90fef353-jpg.jpg';
const IMG_PATH = path.join(__dirname, '..', 'assets', 'bot.jpg');

let imgBuf;
// Pakua picha ya bot kutoka IMG_URL mara moja wakati bot inawaka (na ihifadhi kwenye assets/bot.jpg).
(async () => {
  try {
    const r = await axios.get(IMG_URL, { responseType: 'arraybuffer', timeout: 20000 });
    imgBuf = Buffer.from(r.data);
    try { fs.writeFileSync(IMG_PATH, imgBuf); } catch { /* read-only disk, ignore */ }
  } catch (e) { console.error('Bot image download failed:', e.message); }
})();

const image = () => {
  if (imgBuf === undefined || imgBuf === null) {
    try { imgBuf = fs.readFileSync(IMG_PATH); } catch { imgBuf = null; }
  }
  return imgBuf;
};

// row('Jina', 'x') -> "*Jina:* x"  (tupu ikiwa hakuna thamani)
const row = (k, v) => (v === undefined || v === null || String(v).trim() === '' ? '' : `*${k}:* ${v}`);

// Kadi ya ujumbe
const card = (title, rows = []) => {
  const body = rows.filter(Boolean).map((r) => `│ ▸ ${r}`).join('\n');
  return `╭─❮ *${title}* ❯\n${body ? body + '\n' : ''}╰──────────────\n_${FOOTER}_`;
};

module.exports = { BOT_NAME, OWNER_NAME, OWNER_NUMBER, FOOTER, IMG_URL, image, row, card };
