# 🚀 AI-Powered Resume Builder

A **production-ready, full-stack Resume Builder web application** that enables users to create, manage, enhance, and export professional resumes using modern technologies and AI assistance.

This project integrates **secure authentication**, **dynamic resume creation**, **AI-powered writing enhancement**, and **PDF export** into a polished, responsive platform.

---

## 🌟 Key Features

- Full CRUD Resume Management  
- Secure Authentication (Email + Google OAuth)  
- AI Resume Enhancement (Google Gemini AI)  
- 3 Professional Resume Templates  
- One-Click PDF Export  
- Fully Responsive Design  
- Dark Mode Support  
- Production-Ready Architecture  

---

## 🧱 Tech Stack

| Layer | Technology |
|------|------------|
| Frontend | React 19, Vite 6 |
| Styling | Tailwind CSS 3.4 |
| Backend | Supabase (PostgreSQL + Auth) |
| AI | Google Gemini AI API |
| Forms | React Hook Form |
| Routing | React Router DOM 7 |
| Animations | GSAP, Framer Motion |
| PDF Export | jsPDF, html2canvas |
| Icons | Lucide React |

---

## 🔐 Authentication System

- Email/Password Signup & Login  
- Google OAuth Integration  
- Forgot Password Flow  
- Protected Routes  
- Session Management  

---

## 📝 Resume Builder Modules

Users can dynamically add and edit:

- Personal Information  
- Professional Summary  
- Work Experience (multiple entries)  
- Education  
- Skills  
- Projects  
- Certifications  
- Languages  

---

## 🎨 Resume Templates

1. **ATS-Friendly Template** — Optimized for Applicant Tracking Systems  
2. **Modern Template** — Clean layout with color accents  
3. **Professional Template** — Two-column corporate design  

Features:
- Real-time preview  
- Instant template switching  

---

## 🤖 AI Enhancement (Gemini AI)

- Improve professional summaries  
- Enhance work experience descriptions  
- Generate skill suggestions  
- ATS optimization  

---

## 📥 PDF Export

- High-quality resume download  
- A4 formatted output  
- One-click generation  

---

## 🔎 Search & Filter

- Search resumes by title  
- Search by skills  
- Filter by template  
- Real-time results  

---

## 📱 UI/UX Features

- Modern landing page  
- Dark mode  
- Fully responsive (Mobile → Desktop → Large screens)  
- Smooth animations  
- Professional design system  

---

## 🗂 Project Structure

resume-builder/
├── src/
│ ├── components/
│ ├── config/
│ ├── pages/
│ ├── services/
│ ├── utils/
│ ├── App.jsx
│ └── main.jsx
├── database/schema.sql
├── public/
├── package.json
└── vite.config.js


---

## ⚙️ Installation & Setup

### 1️⃣ Install Dependencies
```bash
cd resume-builder
npm install

2️⃣ Setup Supabase

Create account at Supabase

Create new project

Copy Project URL and Anon Key

Run SQL from database/schema.sql

3️⃣ Get Gemini API Key

Visit Google AI Studio

Generate an API key

4️⃣ Configure Environment Variables

cp .env.example .env

Add Supabase and Gemini credentials inside .env.

5️⃣ Run the App

npm run dev

🔒 Security

Row Level Security (RLS)

User data isolation

Encrypted storage

Environment variables

Input validation

XSS & CSRF protection

🚀 Deployment
Vercel
vercel --prod

Netlify
netlify deploy --prod

Custom Hosting
npm run build
# Deploy the 'dist' folder

📊 Performance Optimizations

Code splitting

Lazy loading

Minified assets

Optimized rendering

📚 Documentation

README.md

QUICKSTART.md

DEPLOYMENT.md

FEATURES.md

TESTING.md

CONTRIBUTING.md

CHANGELOG.md

LICENSE

🏁 Project Status

✅ Production Ready
✅ Fully Responsive
✅ Secure
✅ AI Integrated

👨‍💻 Author

Developed as a full-stack modern web application demonstrating real-world best practices in UI/UX, authentication, AI integration, and scalable architecture.

⭐ If you find this project useful, consider giving it a star!
