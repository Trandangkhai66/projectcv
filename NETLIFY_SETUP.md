# Resume Builder - Netlify Deployment Guide

## ✅ Features Implemented

### 1. User Management (FR-1)
- ✅ Register/Login with email/password
- ✅ Guest Mode (data saved in localStorage)
- ✅ User Profile (edit name, email, phone, address, avatar)
- ✅ Delete Account
- ✅ Logout

### 2. CV Building & Editing (FR-2)
- ✅ Multiple sections: Personal Info, Experience, Education, Skills, Projects, Certificates, Activities
- ✅ Drag & Drop to reorder sections
- ✅ Multiple Templates (Modern, Classic, Minimalist)
- ✅ Real-time Preview
- ✅ Auto-save drafts to localStorage

### 3. Export & Share (FR-3)
- ✅ Export to PDF (via print dialog)
- ✅ Export to DOCX
- ✅ Create shareable links with expiration
- ✅ Public/Private CV settings

### 4. Version Management (FR-4)
- ✅ Duplicate CV versions
- ✅ Multiple CVs per account
- ✅ (Backend ready for comparison)

### 5. Additional Features
- ✅ Tutorial tips on Dashboard
- ✅ CV quality suggestions
- ✅ Responsive design
- ✅ Authentication with JWT

## 🚀 Deployment Instructions

### Frontend - Netlify

#### 1. Connect to GitHub
- Push this repo to GitHub
- Go to https://app.netlify.com
- Click "New site from Git"
- Select your repository

#### 2. Build Settings
```
Build command: npm run build
Publish directory: dist
```

#### 3. Environment Variables
In Netlify > Settings > Build & Deploy > Environment:
```
VITE_API_URL=https://your-backend-api.com
```

### Backend - Deploy Separately

#### Option A: Render (Free with limitations)
1. Go to https://render.com
2. Create new Web Service
3. Connect GitHub repo (select `backend/` directory)
4. Set Build command: `npm install`
5. Set Start command: `npm start`
6. Add env var: `JWT_SECRET=your-secret-key`
7. Set PORT=4000 (or default)

#### Option B: Railway
1. Go to https://railway.app
2. Create new project
3. Connect GitHub
4. Select backend folder
5. Add JWT_SECRET env var
6. Deploy

#### Option C: Heroku (Legacy)
```bash
heroku create your-resume-api
cd backend
git push heroku main
heroku config:set JWT_SECRET=your-secret-key
```

#### Option D: Local/VPS
```bash
cd backend
npm install
JWT_SECRET=your-secret npm start
```

## 📋 Database Setup

### First Time Setup
The backend will create SQLite database automatically. To initialize tables:

```bash
cd backend
node migrate.js
```

Or manually create tables:
```sql
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  email TEXT UNIQUE,
  password_hash TEXT,
  name TEXT,
  phone TEXT,
  address TEXT,
  avatar_path TEXT
);

CREATE TABLE IF NOT EXISTS cvs (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  title TEXT,
  meta_json TEXT,
  sections_json TEXT,
  template TEXT DEFAULT 'modern',
  is_public INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cv_versions (
  id INTEGER PRIMARY KEY,
  cv_id INTEGER NOT NULL,
  version_name TEXT,
  meta_json TEXT,
  sections_json TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS shared_links (
  id INTEGER PRIMARY KEY,
  cv_id INTEGER NOT NULL,
  token TEXT UNIQUE,
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  message TEXT,
  read INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🌐 API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Users
- `PUT /api/user/profile` - Update profile (requires auth)
- `DELETE /api/user` - Delete account (requires auth)

### CVs
- `POST /api/cv` - Create CV (requires auth)
- `GET /api/cv` - List CVs (requires auth)
- `GET /api/cv/:id` - Get CV details
- `PUT /api/cv/:id` - Update CV (requires auth)
- `DELETE /api/cv/:id` - Delete CV (requires auth)
- `POST /api/cv/:id/duplicate` - Duplicate CV (requires auth)

### Sharing
- `POST /api/cv/:id/share` - Create share link (requires auth)
- `GET /s/:token` - View shared CV (public)

## 🔒 Security Notes

- Change `JWT_SECRET` in production
- Use HTTPS for all connections
- Validate all user inputs
- Keep dependencies updated
- Enable CORS only for your domain
- Database is not encrypted (encrypt in production)

## ⚙️ Environment Variables

### Frontend (.env)
```
VITE_API_URL=https://your-backend-api.com
```

### Backend (.env)
```
JWT_SECRET=your-secret-key-here
PORT=4000
NODE_ENV=production
```

## 🐛 Troubleshooting

### Issue: "Cannot POST /api/cv"
- Check backend is running
- Verify VITE_API_URL environment variable
- Check CORS settings

### Issue: "No auth header"
- Make sure user is logged in
- Token should be in localStorage
- Check JWT_SECRET matches

### Issue: Database locked
- Only one process should access SQLite
- Restart backend service
- Use PostgreSQL for production

## 📱 Frontend Pages

- `/` - Dashboard (home page)
- `/auth` - Login/Register
- `/editor` - CV Editor
- `/my-cvs` - Manage CVs
- `/profile` - User Profile
- `/s/:token` - Public CV Share

## 🎯 Next Steps (Optional Features)

- [ ] Google/LinkedIn OAuth
- [ ] AI-powered CV suggestions
- [ ] Spell check & grammar
- [ ] CV score calculation
- [ ] Email notifications
- [ ] PDF preview before download
- [ ] Template customization UI
- [ ] Bulk import CVs
- [ ] Analytics dashboard

