# Resume Builder - Professional CV Creation App

A modern, full-featured web application for creating, editing, and sharing professional CVs/resumes.

## Features

### ✨ Core Features
- **User Authentication** - Register, login, guest mode
- **CV Management** - Create, edit, duplicate, delete multiple CVs
- **Rich Editor** - Add/edit multiple sections with drag-and-drop
- **Templates** - Modern, Classic, Minimalist designs
- **Customization** - Font, color, and layout options
- **Export** - Download as PDF or DOCX
- **Sharing** - Create secure shareable links
- **Profiles** - Update personal information and avatar

### 🎯 Section Types
- Personal Information
- Work Experience
- Education
- Skills
- Projects
- Certificates
- Activities

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- UUID
- Framer Motion

### Backend
- Node.js / Express
- SQLite 3
- JWT Authentication
- Bcrypt (password hashing)
- CORS

## Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Setup

```bash
# Clone repository
git clone <repo-url>
cd resume-builder

# Install dependencies
cd frontend && npm install
cd ../backend && npm install

# Create environment files
cd ../frontend
cp .env.example .env.local

cd ../backend
# Create .env file with:
# JWT_SECRET=your-secret-key
# PORT=4000
```

## Development

### Start Frontend (Vite dev server)
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

### Start Backend (Express server)
```bash
cd backend
npm start
# Runs on http://localhost:4000
```

### Build for Production
```bash
cd frontend
npm run build
# Output in dist/
```

## Project Structure

```
resume-builder/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EditorPage.jsx
│   │   │   ├── MyCVsPage.jsx
│   │   │   ├── AuthPage.jsx
│   │   │   └── ProfilePage.jsx
│   │   ├── components/
│   │   │   └── ShareModal.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles/
│   ├── index.html
│   ├── vite.config.js
│   ├── netlify.toml
│   ├── package.json
│   └── tailwind.config.cjs
├── backend/
│   ├── server.js
│   ├── migrate.js
│   ├── package.json
│   └── data/
│       └── app.db
└── NETLIFY_SETUP.md
```

## API Documentation

See [NETLIFY_SETUP.md](./NETLIFY_SETUP.md) for complete API reference.

### Key Endpoints
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `POST /api/cv` - Create CV
- `GET /api/cv` - List user's CVs
- `PUT /api/cv/:id` - Update CV
- `DELETE /api/cv/:id` - Delete CV
- `POST /api/cv/:id/share` - Create share link

## Deployment

### Quick Deploy to Netlify

1. Push to GitHub
2. Connect repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Set env var: `VITE_API_URL=<your-api-url>`

For detailed instructions, see [NETLIFY_SETUP.md](./NETLIFY_SETUP.md)

## Database

SQLite is used for development. For production, consider:
- PostgreSQL
- MySQL
- MongoDB

Tables:
- `users` - User accounts
- `cvs` - CV documents
- `cv_versions` - Version history
- `shared_links` - Public share links
- `notifications` - User notifications

## Security

- Passwords hashed with bcrypt
- JWT token authentication
- CORS protection
- Input validation
- XSS protection via React

**Production Checklist:**
- [ ] Change JWT_SECRET
- [ ] Enable HTTPS
- [ ] Use database encryption
- [ ] Set secure CORS origins
- [ ] Validate all inputs
- [ ] Use environment variables
- [ ] Enable rate limiting
- [ ] Regular backups

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Vite for fast builds
- Tailwind CSS for small bundle
- Lazy loading pages
- Optimized re-renders
- LocalStorage caching

## Known Limitations

- SQLite not suitable for high concurrency (production)
- PDF export uses browser print (not perfect)
- No real-time collaboration
- No spell check (yet)
- No AI suggestions (planned)

## Future Features

- [ ] Google/LinkedIn OAuth
- [ ] Real-time collaboration
- [ ] AI-powered suggestions
- [ ] Spell check & grammar
- [ ] Email templates
- [ ] Analytics dashboard
- [ ] Custom domains
- [ ] White-label option

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Email: support@resumebuilder.app
- Documentation: [NETLIFY_SETUP.md](./NETLIFY_SETUP.md)

## Authors

- Development Team

---

**Start building your professional CV today!** 🚀
