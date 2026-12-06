'use strict';
require('dotenv').config();
const cfg = require('./config');
const express = require('express');
const crypto = require('crypto');
const path = require('path');
const { MongoClient } = require('mongodb');
const { createBot } = require('./silamd/bot');
const app = express();
app.set('trust proxy', 1); // Heroku: real client IP for login rate limiting
app.disable('x-powered-by');
app.use(express.json({ limit: '8kb' }));
app.use(express.static(path.join(__dirname, 'sila')));
const PORT = process.env.PORT || 3000;
const PIN = cfg.ADMIN_PIN;
const SECRET = cfg.SESSION_SECRET;
const MONGO = cfg.MONGODB_URI;
if (!MONGO || !PIN || !SECRET || SECRET.length < 32) { console.error('Set MONGODB_URI, ADMIN_PIN and SESSION_SECRET (32+ chars) in Heroku Config Vars'); process.exit(1); }
function token() { const timestamp = String(Date.now()); const sig = crypto.createHmac('sha256', SECRET).update(timestamp).digest('hex'); return `${timestamp}.${sig}`; }
function verify(tokenValue) {
  if (typeof tokenValue !== 'string') return false;
  const [stamp, sig] = tokenValue.split('.');
  if (!/^\d+$/.test(stamp || '') || !/^[a-f0-9]{64}$/.test(sig || '')) return false;
  if (Date.now() - Number(stamp) > 3600000 || Number(stamp) > Date.now()) return false;
  const expected = crypto.createHmac('sha256', SECRET).update(stamp).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}
function secure(req,res,next) { if (!verify((req.headers.authorization || '').replace(/^Bearer /, ''))) return res.status(401).json({ error: 'Unauthorized' }); next(); }
let bot;
const attempts = new Map();
app.post('/api/login', (req,res) => {
  const ip = req.ip;
  const item = attempts.get(ip) || { count: 0, until: 0 };
  if (item.until > Date.now()) return res.status(429).json({ error: 'Try again later' });
  const supplied = String(req.body.pin || '');
  const a = crypto.createHash('sha256').update(supplied).digest();
  const b = crypto.createHash('sha256').update(PIN).digest();
  if (!crypto.timingSafeEqual(a,b)) { item.count++; if (item.count >= 5) { item.until = Date.now() + 15 * 60000; item.count = 0; } attempts.set(ip,item); return res.status(401).json({ error: 'Incorrect PIN' }); }
  attempts.delete(ip); res.json({ token: token() });
});
app.get('/api/status', secure, (req,res) => res.json(bot.info()));
app.post('/api/pair', secure, async (req,res) => {
  const number = String(req.body.number || '').replace(/\D/g, '');
  if (!/^\d{10,15}$/.test(number)) return res.status(400).json({ error: 'Enter phone in international format' });
  try { res.json(await bot.pair(number)); } catch (e) { console.error('Pairing:',e); res.status(500).json({ error: e.message }); }
});
app.post('/api/reset', secure, async (req,res) => { try { await bot.reset(); res.json({ success:true }); } catch(e) { res.status(500).json({ error: e.message }); } });
app.get('/api/health', (req,res) => res.json({ success: true, service: 'MATRIX4-XMD' }));
app.get('*', (req,res) => res.sendFile(path.join(__dirname, 'sila', 'index.html')));
(async () => {
  const client = new MongoClient(MONGO, { serverSelectionTimeoutMS: 15000 });
  await client.connect();
  bot = createBot(client.db('sila_channel_mini'));
  app.listen(PORT, '0.0.0.0', () => console.log(`MATRIX4-XMD listening on ${PORT}`));
  bot.init().catch(e => console.error('Initial connection:', e.message));
})().catch(e => { console.error('Startup error:',e.message); process.exit(1); });
