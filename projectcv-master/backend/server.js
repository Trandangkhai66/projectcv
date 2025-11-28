const express = require('express');
const Database = require('better-sqlite3');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const { Document, Packer, Paragraph, TextRun } = require('docx');

const app = express();
const db = new Database(path.join(__dirname, 'data', 'app.db'));
const upload = multer({ dest: path.join(__dirname, 'uploads') });

const JWT_SECRET = process.env.JWT_SECRET || 'please-change-this-secret';

app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// helper
function authMiddleware(req, res, next){
  const h = req.headers.authorization;
  if(!h) return res.status(401).json({error:'no auth'});
  const tok = h.split(' ')[1];
  try{
    const payload = jwt.verify(tok, JWT_SECRET);
    req.userId = payload.id;
    next();
  }catch(e){ return res.status(401).json({error:'invalid token'}); }
}

// AUTH: register/login
app.post('/api/auth/register', async (req,res)=>{
  const {email, password, name} = req.body;
  if(!email || !password) return res.status(400).json({error:'email+password required'});
  const exists = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if(exists) return res.status(400).json({error:'email taken'});
  const hash = await bcrypt.hash(password, 10);
  const info = db.prepare('INSERT INTO users (email, password_hash, name) VALUES (?,?,?)').run(email, hash, name||'');
  const user = db.prepare('SELECT id,email,name FROM users WHERE id = ?').get(info.lastInsertRowid);
  const token = jwt.sign({id:user.id}, JWT_SECRET, {expiresIn:'7d'});
  res.json({user, token});
});

app.post('/api/auth/login', async (req,res)=>{
  const {email, password} = req.body;
  const u = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if(!u) return res.status(401).json({error:'invalid'});
  const ok = await bcrypt.compare(password, u.password_hash);
  if(!ok) return res.status(401).json({error:'invalid'});
  const token = jwt.sign({id:u.id}, JWT_SECRET, {expiresIn:'7d'});
  res.json({user:{id:u.id,email:u.email,name:u.name}, token});
});

app.get('/api/auth/me', authMiddleware, (req,res)=>{
  const u = db.prepare('SELECT id,email,name,phone,address,avatar_path FROM users WHERE id = ?').get(req.userId);
  res.json(u);
});

// profile update (avatar upload)
app.put('/api/user/profile', authMiddleware, upload.single('avatar'), (req,res)=>{
  const {name, phone, address} = req.body;
  let avatar_path = null;
  if(req.file){
    const ext = path.extname(req.file.originalname) || '';
    const nid = uuidv4() + ext;
    const dest = path.join(__dirname, 'uploads', nid);
    fs.renameSync(req.file.path, dest);
    avatar_path = '/uploads/' + nid;
  }
  const stmt = db.prepare('UPDATE users SET name = ?, phone = ?, address = ?, avatar_path = COALESCE(?, avatar_path) WHERE id = ?');
  stmt.run(name||'', phone||'', address||'', avatar_path, req.userId);
  const u = db.prepare('SELECT id,email,name,phone,address,avatar_path FROM users WHERE id = ?').get(req.userId);
  res.json(u);
});

// delete account (and related data)
app.delete('/api/user', authMiddleware, (req,res)=>{
  const userId = req.userId;
  // delete uploads for user's cvs? skipping file-level cleanup for simplicity
  db.prepare('DELETE FROM cv_versions WHERE cv_id IN (SELECT id FROM cvs WHERE user_id = ?)').run(userId);
  db.prepare('DELETE FROM shared_links WHERE cv_id IN (SELECT id FROM cvs WHERE user_id = ?)').run(userId);
  db.prepare('DELETE FROM cvs WHERE user_id = ?').run(userId);
  db.prepare('DELETE FROM notifications WHERE user_id = ?').run(userId);
  db.prepare('DELETE FROM users WHERE id = ?').run(userId);
  res.json({deleted:true});
});

// CV CRUD
app.get('/api/cv', (req,res)=>{
  // optional query: ?public=1 to list public cvs
  const q = req.query.public ? db.prepare('SELECT * FROM cvs WHERE is_public = 1 ORDER BY updated_at DESC').all() : db.prepare('SELECT * FROM cvs ORDER BY updated_at DESC').all();
  const parsed = q.map(r=>({id:r.id, user_id:r.user_id, title:r.title, meta:JSON.parse(r.meta_json||'{}'), sections:JSON.parse(r.sections_json||'[]'), template:r.template, is_public: r.is_public}));
  res.json(parsed);
});

app.get('/api/cv/:id', (req,res)=>{
  const r = db.prepare('SELECT * FROM cvs WHERE id = ?').get(req.params.id);
  if(!r) return res.status(404).json({error:'not found'});
  res.json({id:r.id, user_id:r.user_id, title:r.title, meta:JSON.parse(r.meta_json||'{}'), sections:JSON.parse(r.sections_json||'[]'), template:r.template, is_public: r.is_public});
});

app.post('/api/cv', authMiddleware, (req,res)=>{
  const payload = req.body;
  const meta = JSON.stringify(payload.meta || {});
  const sections = JSON.stringify(payload.sections || []);
  const template = payload.template || 'modern';
  const title = (payload.meta && payload.meta.name) ? payload.meta.name : 'Untitled';
  const info = db.prepare('INSERT INTO cvs (user_id, title, meta_json, sections_json, template) VALUES (?,?,?,?,?)').run(req.userId, title, meta, sections, template);
  const cv = db.prepare('SELECT * FROM cvs WHERE id = ?').get(info.lastInsertRowid);
  // create initial version
  db.prepare('INSERT INTO cv_versions (cv_id, version_name, meta_json, sections_json) VALUES (?,?,?,?)').run(cv.id, 'v1', meta, sections);
  res.status(201).json({id:cv.id, user_id:cv.user_id, title:cv.title, meta:JSON.parse(cv.meta_json||'{}'), sections:JSON.parse(cv.sections_json||'[]'), template:cv.template});
});

app.put('/api/cv/:id', authMiddleware, (req,res)=>{
  const id = req.params.id;
  const payload = req.body;
  const cv = db.prepare('SELECT * FROM cvs WHERE id = ?').get(id);
  if(!cv) return res.status(404).json({error:'not found'});
  if(cv.user_id !== req.userId) return res.status(403).json({error:'forbidden'});
  const meta = JSON.stringify(payload.meta || {});
  const sections = JSON.stringify(payload.sections || []);
  const template = payload.template || cv.template;
  const title = (payload.meta && payload.meta.name) ? payload.meta.name : cv.title;
  db.prepare('UPDATE cvs SET title = ?, meta_json = ?, sections_json = ?, template = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(title, meta, sections, template, id);
  // save a version if requested (payload.saveVersion true)
  if(payload.saveVersion){
    const versionName = payload.versionName || ('v' + Date.now());
    db.prepare('INSERT INTO cv_versions (cv_id, version_name, meta_json, sections_json) VALUES (?,?,?,?)').run(id, versionName, meta, sections);
  }
  const updated = db.prepare('SELECT * FROM cvs WHERE id = ?').get(id);
  res.json({id:updated.id, user_id:updated.user_id, title:updated.title, meta:JSON.parse(updated.meta_json||'{}'), sections:JSON.parse(updated.sections_json||'[]'), template:updated.template, is_public: updated.is_public});
});

app.delete('/api/cv/:id', authMiddleware, (req,res)=>{
  const id = req.params.id;
  const cv = db.prepare('SELECT * FROM cvs WHERE id = ?').get(id);
  if(!cv) return res.status(404).json({error:'not found'});
  if(cv.user_id !== req.userId) return res.status(403).json({error:'forbidden'});
  db.prepare('DELETE FROM cv_versions WHERE cv_id = ?').run(id);
  db.prepare('DELETE FROM shared_links WHERE cv_id = ?').run(id);
  db.prepare('DELETE FROM cvs WHERE id = ?').run(id);
  res.json({deleted:true});
});

// duplicate
app.post('/api/cv/:id/duplicate', authMiddleware, (req,res)=>{
  const id = req.params.id;
  const cv = db.prepare('SELECT * FROM cvs WHERE id = ?').get(id);
  if(!cv) return res.status(404).json({error:'not found'});
  if(cv.user_id !== req.userId) return res.status(403).json({error:'forbidden'});
  const meta = cv.meta_json;
  const sections = cv.sections_json;
  const title = (JSON.parse(meta).name || 'Copy') + ' (Copy)';
  const info = db.prepare('INSERT INTO cvs (user_id, title, meta_json, sections_json, template) VALUES (?,?,?,?,?)').run(req.userId, title, meta, sections, cv.template);
  const newcv = db.prepare('SELECT * FROM cvs WHERE id = ?').get(info.lastInsertRowid);
  res.json({id:newcv.id, title:newcv.title});
});

// versions
app.get('/api/cv/:id/versions', authMiddleware, (req,res)=>{
  const rows = db.prepare('SELECT * FROM cv_versions WHERE cv_id = ? ORDER BY created_at DESC').all(req.params.id);
  res.json(rows.map(r=>({id:r.id, version_name:r.version_name, meta:JSON.parse(r.meta_json||'{}'), sections:JSON.parse(r.sections_json||'[]'), created_at:r.created_at})));
});

app.get('/api/cv/:id/compare/:otherId', authMiddleware, (req,res)=>{
  const a = db.prepare('SELECT * FROM cvs WHERE id = ?').get(req.params.id);
  const b = db.prepare('SELECT * FROM cvs WHERE id = ?').get(req.params.otherId);
  if(!a || !b) return res.status(404).json({error:'not found'});
  // simple compare: sections by index/title
  const sa = JSON.parse(a.sections_json||'[]');
  const sb = JSON.parse(b.sections_json||'[]');
  const added = sb.filter(s2 => !sa.some(s1 => s1.title === s2.title && s1.content === s2.content));
  const removed = sa.filter(s1 => !sb.some(s2 => s2.title === s1.title && s2.content === s1.content));
  const changed = sa.filter(s1 => sb.some(s2 => s2.title === s1.title && s2.content !== s1.content)).map(s1=>({title:s1.title, before:s1.content, after: sb.find(s2=>s2.title===s1.title).content}));
  res.json({added, removed, changed});
});

// share link
app.post('/api/cv/:id/share', authMiddleware, (req,res)=>{
  const id = req.params.id;
  const {expiresInSeconds} = req.body;
  const token = uuidv4();
  const expires_at = expiresInSeconds ? new Date(Date.now() + expiresInSeconds*1000).toISOString() : null;
  db.prepare('INSERT INTO shared_links (cv_id, token, expires_at) VALUES (?,?,?)').run(id, token, expires_at);
  res.json({token, url: `${req.protocol}://${req.get('host')}/s/${token}`});
});

app.get('/s/:token', (req,res)=>{
  const token = req.params.token;
  const r = db.prepare('SELECT * FROM shared_links WHERE token = ?').get(token);
  if(!r) return res.status(404).send('Not found');
  if(r.expires_at && new Date(r.expires_at) < new Date()) return res.status(410).send('Expired');
  const cv = db.prepare('SELECT * FROM cvs WHERE id = ?').get(r.cv_id);
  if(!cv) return res.status(404).send('Not found');
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Shared CV</title></head><body><pre>${JSON.stringify({meta:JSON.parse(cv.meta_json||'{}'), sections:JSON.parse(cv.sections_json||'[]')}, null, 2)}</pre></body></html>`;
  res.send(html);
});

// export DOCX
app.get('/api/cv/:id/docx', authMiddleware, async (req,res)=>{
  const id = req.params.id;
  const r = db.prepare('SELECT * FROM cvs WHERE id = ?').get(id);
  if(!r) return res.status(404).json({error:'not found'});
  const meta = JSON.parse(r.meta_json || '{}');
  const sections = JSON.parse(r.sections_json || '[]');
  const doc = new Document();
  const children = [];
  children.push(new Paragraph({children:[ new TextRun({text: meta.name || 'CV', bold:true, size:32}) ]}));
  if(meta.title) children.push(new Paragraph({children:[ new TextRun({text: meta.title, italics:true}) ]}));
  sections.forEach(s=>{
    children.push(new Paragraph({children:[ new TextRun({text: s.title, bold:true}) ]}));
    children.push(new Paragraph({children:[ new TextRun({text: s.content}) ]}));
  });
  doc.addSection({children});
  const b = await Packer.toBuffer(doc);
  res.setHeader('Content-Disposition', `attachment; filename="${(meta.name||'cv')}.docx"`);
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  res.send(b);
});

// notifications (simple)
app.get('/api/notifications', authMiddleware, (req,res)=>{
  const rows = db.prepare('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC').all(req.userId);
  res.json(rows);
});
app.post('/api/notifications/markread', authMiddleware, (req,res)=>{
  const {id} = req.body;
  db.prepare('UPDATE notifications SET read = 1 WHERE id = ? AND user_id = ?').run(id, req.userId);
  res.json({ok:true});
});

// serve frontend static in production if built
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));

const port = process.env.PORT || 4000;
app.listen(port, ()=> console.log('Server started on', port));
