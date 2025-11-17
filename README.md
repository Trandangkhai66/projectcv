
Full-stack Resume Builder (Modern Clean UI) - Ready to run (local dev)

Structure:
- /frontend  (React + Vite + Tailwind UI - Modern Clean)
- /backend   (Node/Express + SQLite full-featured backend)

Quick Start:
1) Backend
   cd backend
   npm install
   # set JWT_SECRET environment variable recommended
   node migrate.js
   node server.js
   Server listens on http://localhost:4000

2) Frontend
   cd frontend
   npm install
   npm run dev
   Open http://localhost:5173 (Vite)

Notes:
- OAuth (Google/LinkedIn) scaffold is not included in server.js for simplicity; add passport integration if needed and set credentials.
- Make sure Node >=16 installed.
