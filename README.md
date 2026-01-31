🚀 AI-Powered Resume Builder (Full-Stack)

A production-ready, full-stack Resume Builder web application that allows users to create, manage, enhance, and export professional resumes using modern web technologies and AI assistance.

This system combines secure authentication, dynamic resume building, AI-powered content improvement, and PDF export into a polished, responsive application.

🌟 Key Highlights

Full CRUD Resume Management

Secure Authentication (Email + Google OAuth)

AI Resume Enhancement (Gemini AI)

3 Professional Resume Templates

One-Click PDF Export

Fully Responsive + Dark Mode

Production-ready architecture

🧱 Tech Stack
Layer	Technology
Frontend	React 19, Vite 6
Styling	Tailwind CSS 3.4
Backend	Supabase (PostgreSQL + Auth)
AI	Google Gemini AI API
Forms	React Hook Form
Routing	React Router DOM 7
Animations	GSAP, Framer Motion
PDF Export	jsPDF + html2canvas
Icons	Lucide React
🔐 Authentication Features

Email/Password Sign Up & Login

Google OAuth Integration

Forgot Password Flow

Protected Routes

Session Management

📝 Resume Builder Features

Users can dynamically create and manage:

Personal Information

Professional Summary

Work Experience (multiple entries)

Education

Skills

Projects

Certifications

Languages

🎨 Resume Templates

ATS-Friendly Template – Optimized for applicant tracking systems

Modern Template – Stylish layout with color accents

Professional Template – Two-column corporate format

Features:

Real-time preview

Template switching

🤖 AI Enhancement (Gemini)

Improve professional summaries

Enhance experience descriptions

Suggest skills

ATS optimization

📥 PDF Export

High-quality resume download

Proper A4 formatting

One-click generation

🔎 Search & Filter

Search by resume title

Search by skills

Filter by template

Real-time results

📱 UI/UX Features

Modern landing page

Dark mode

Fully responsive (mobile → large screens)

Smooth animations

Professional design system

🗂 Project Structure
resume-builder/
├── src/
│   ├── components/
│   ├── config/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── database/schema.sql
├── public/
├── package.json
└── vite.config.js

⚙️ Installation Guide
1️⃣ Install Dependencies
cd resume-builder
npm install

2️⃣ Setup Supabase

Create account at Supabase

Create a new project

Copy Project URL + Anon Key

Run SQL from database/schema.sql

3️⃣ Get Gemini API Key

Visit Google AI Studio

Generate API Key

4️⃣ Configure Environment
cp .env.example .env


Add your Supabase + Gemini credentials.

5️⃣ Run the App
npm run dev


Open: http://localhost:3000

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

📚 Documentation Included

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
