# Madhumitha P N — Full-Stack Developer Portfolio

A responsive React portfolio with a Node.js + Express REST API and MySQL contact-message storage.

## Stack
- Frontend: React, Vite, CSS
- Backend: Node.js, Express
- Database: MySQL (`mysql2/promise`)

## Project structure
```text
madhumitha-fullstack-portfolio/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
└── backend/
    ├── src/
    │   ├── config/db.js
    │   ├── controllers/contactController.js
    │   ├── routes/contactRoutes.js
    │   ├── routes/projectRoutes.js
    │   └── server.js
    ├── database/schema.sql
    ├── .env.example
    └── package.json
```

## 1. Requirements
Install Node.js (LTS) and MySQL 8.

## 2. Set up the database
1. Start MySQL.
2. Run `backend/database/schema.sql` in MySQL Workbench or the MySQL command line.
3. Copy `backend/.env.example` to `backend/.env`.
4. Update the MySQL username and password in `.env`.

## 3. Run the backend
```bash
cd backend
npm install
npm run dev
```
The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

## 4. Run the frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## Contact form
The form sends a POST request to `http://localhost:5000/api/contact`.
Messages are saved in the MySQL `contact_messages` table. Make sure the backend and MySQL are running.

## Personal details
The content is based on the supplied resume. Update the text and links in `frontend/src/App.jsx` if any detail changes.

## Design & Features Update
- **Professional Formal Profile Headshot**: Embedded high-definition professional headshot in an executive glassmorphic frame with glowing aura, live status indicator (`🟢 Ready to Join Immediately`), and candidate credentials.
- **HR & Recruiter Fast-Track Cheat Sheet**: High-contrast, 60-second evaluation section detailing target roles, 0-day notice period, immediate availability, location flexibility, and the distinct MCA + MBA + IT recruiter advantage.
- **Interactive ATS Resume Modal**: Instant in-browser ATS-formatted resume viewer with one-click print and PDF save (`window.print()`).
- **Interactive Project Showcase**: Filterable portfolio (`All`, `Full-Stack`, `AI & Research`, `Frontend`) with architectural highlights, tech stack tags, GitHub repositories, and interactive discussion triggers.
- **Technical Skills Matrix**: Comprehensive categorization spanning Frontend (React 18), Backend & APIs (Node/Express), Database (MySQL), AI/ML & Innovation, Tools, and MBA-level cross-functional communication.
- **One-Click Verified Contact & Quick Inquiries**: 1-click email and phone copying with toast notifications, direct WhatsApp chat integration, and backend MySQL-connected recruiter inquiry form.
