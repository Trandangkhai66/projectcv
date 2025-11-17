# Quick Start Guide - Resume Builder

## 🚀 5 Phút Deploy to Netlify

### Step 1: Chuẩn bị GitHub
```bash
git add .
git commit -m "Add all features for Netlify deployment"
git push origin master
```

### Step 2: Deploy Frontend (Netlify)

1. Vào https://app.netlify.com
2. Click "New site from Git"
3. Chọn repository
4. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Base directory: `frontend`

5. **Environment variables**:
   - VITE_API_URL: `https://your-backend-api.com`

6. Click "Deploy"

### Step 3: Deploy Backend (Render)

1. Vào https://render.com
2. Click "New +" → "Web Service"
3. Connect GitHub
4. **Settings**:
   - Name: `resume-builder-api`
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`

5. **Environment**:
   - JWT_SECRET: `your-secret-key-here`
   - PORT: `4000`

6. Click "Deploy"

### Step 4: Update API URL (Netlify)

1. Sau khi Render deploy xong, lấy URL (ví dụ: `https://resume-builder-api.onrender.com`)
2. Vào Netlify Settings → Environment variables
3. Update `VITE_API_URL` = `https://resume-builder-api.onrender.com`
4. Trigger redeploy

### Done! 🎉

Frontend: `https://your-site.netlify.app`
Backend: `https://your-api.onrender.com`

---

## 📝 Testing Locally

### Install dependencies
```bash
cd frontend
npm install
cd ../backend
npm install
```

### Terminal 1: Backend
```bash
cd backend
npm start
# Runs on http://localhost:4000
```

### Terminal 2: Frontend
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

### Test
1. Mở http://localhost:5173
2. Click "Sign In"
3. Register account
4. Create CV
5. Test all features

---

## 🎨 Features at a Glance

| Feature | Location | How to Use |
|---|---|---|
| Register/Login | `/auth` | Enter email + password |
| Create CV | `/editor` | Click "Create CV" or use editor |
| Edit Profile | `/profile` | Click avatar → "My Profile" |
| View CVs | `/my-cvs` | Click "My CVs" in nav |
| Edit CV | `/editor` | Click "Edit" on CV card |
| Duplicate | `/my-cvs` | Click "Duplicate" button |
| Delete CV | `/my-cvs` | Click "Delete" button |
| Export PDF | `/editor` | Click "Export PDF" |
| Export DOCX | `/editor` | Click "Export DOCX" |
| Share CV | `/editor` | Copy share link (optional feature) |
| Guest Mode | `/auth` | Click "Guest Mode" |

---

## 🔑 API Endpoints (for reference)

### Auth
```
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me
```

### Users
```
PUT /api/user/profile
DELETE /api/user
```

### CVs
```
POST /api/cv
GET /api/cv
GET /api/cv/:id
PUT /api/cv/:id
DELETE /api/cv/:id
POST /api/cv/:id/duplicate
GET /api/cv/:id/versions
POST /api/cv/:id/share
```

---

## 📦 File Structure

```
resume-builder/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx      # Home page
│   │   │   ├── EditorPage.jsx     # CV editor
│   │   │   ├── MyCVsPage.jsx      # CV management
│   │   │   ├── AuthPage.jsx       # Login/Register
│   │   │   └── ProfilePage.jsx    # User profile
│   │   ├── components/
│   │   │   └── ShareModal.jsx     # Share functionality
│   │   ├── utils/
│   │   │   └── exportUtils.js     # PDF/DOCX export
│   │   ├── App.jsx                # Main router
│   │   └── main.jsx               # Entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── netlify.toml               # Netlify config
│   ├── package.json
│   └── tailwind.config.cjs
├── backend/
│   ├── server.js                  # Express API
│   ├── migrate.js                 # DB setup
│   ├── package.json
│   └── data/
│       └── app.db                 # SQLite database
└── README.md                       # Full docs
```

---

## 🆘 Troubleshooting

### "Cannot connect to API"
- Check backend is running
- Verify VITE_API_URL environment variable
- Check CORS settings in backend

### "Database locked error"
- Restart backend
- Only one process should access SQLite
- Consider PostgreSQL for production

### "Popup blocked error" (PDF export)
- Disable popup blocker
- Or use print dialog (Ctrl+P)

### "Files not found 404"
- Check netlify.toml has redirect rules
- Frontend build output should be in `dist/`

### "CORS error"
- Backend CORS is enabled
- Check API_URL matches exactly
- No trailing slashes

---

## 💡 Tips

1. **Guest mode**: Data only in localStorage, lost on refresh
2. **Drafts**: Auto-save via "Save Draft" button
3. **Templates**: Switch at any time, preview updates
4. **Drag & Drop**: Click and drag section headers to reorder
5. **Export**: Always test PDF before downloading

---

## 📞 Support

- Docs: See README.md and NETLIFY_SETUP.md
- Issues: Check GitHub issues
- API: See server.js for all endpoints

---

## ✅ Pre-launch Checklist

- [ ] Frontend deployed to Netlify
- [ ] Backend deployed to Render/Railway
- [ ] API URL set in Netlify env vars
- [ ] Register and create CV works
- [ ] Export PDF/DOCX works
- [ ] Share link works (optional)
- [ ] Profile edit works
- [ ] Delete account works
- [ ] All pages responsive (mobile)
- [ ] No console errors

Once all checked, you're ready! 🚀
