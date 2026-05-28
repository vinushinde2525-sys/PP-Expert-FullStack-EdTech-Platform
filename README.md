# 🎓 PP Expert — Full-Stack E-Learning Platform

<p align="center">
  A modern <b>EdTech SaaS-style platform</b> built with <b>React + Vite</b> and <b>Express.js</b>.<br/>
  Designed to showcase full-stack architecture, scalable UI, and real-world learning experience features.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue?logo=react" />
  <img src="https://img.shields.io/badge/Backend-Express.js-black?logo=express" />
  <img src="https://img.shields.io/badge/UI-TailwindCSS-38B2AC?logo=tailwind-css" />
  <img src="https://img.shields.io/badge/Status-Production--Ready-success" />
</p>

---

## 📌 Table of Contents

* [✨ Overview](#-overview)
* [🚀 Live Demo](#-live-demo)
* [🔥 Key Highlights](#-key-highlights)
* [🧩 Features](#-features)
* [🏗 Architecture](#-architecture)
* [📂 Project Structure](#-project-structure)
* [⚙️ Tech Stack](#️-tech-stack)
* [📡 API Endpoints](#-api-endpoints)
* [🛠 Getting Started](#-getting-started)
* [📸 Screenshots](#-screenshots)
* [📈 Portfolio Value](#-portfolio-value)
* [🚧 Future Improvements](#-future-improvements)
* [🤝 Contributing](#-contributing)
* [👨‍💻 Author](#-author)

---

## ✨ Overview

**PP Expert** is a **full-stack e-learning platform** that simulates a real-world EdTech application.

It includes:

* Course browsing, filtering, and learning modules
* Gamification (points, badges, leaderboard)
* Quiz system with scoring
* Dashboard analytics and progress tracking

This project demonstrates **production-level frontend + backend integration** with modern tooling.

---



## 🔥 Key Highlights

* ⚡ Full-stack architecture (React + Express)
* 🎯 SaaS-style UI with TailwindCSS
* 🧠 Context API + localStorage state management
* 📊 Analytics dashboard with Recharts
* 🎮 Gamification system (points, badges, leaderboard)
* 🚀 Optimized performance with lazy loading

---

## 🧩 Features

### 🎓 Student Experience

* 🔍 Course search, filter, and categorization
* ❤️ Wishlist / bookmarks (localStorage)
* 📈 Course progress tracking
* 🎥 Video lesson player
* 📝 Notes per lesson
* 🧠 Quiz system with scoring
* ⭐ Course rating system
* 🌙 Dark mode toggle

### 📊 Dashboard

* 📈 Learning analytics (Recharts)
* 🏆 Completed courses tracking
* 🎯 Recommended courses

### 🎮 Gamification

* 🪙 Points system (lessons, quizzes, courses)
* 🏅 Badge unlocking system
* 📜 Certificate generation UI
* 🏆 Leaderboard ranking

### ⚙️ Backend Features

* 🔗 RESTful API architecture
* 🧱 Modular routing (courses, contact, activity)
* 🔍 Filtering, searching, rating APIs
* 🛡 Security with Helmet + rate limiting
* 📊 Request logging with Morgan
* ❗ Global error handling

---

## 🏗 Architecture

```text id="b3mg5r"
Frontend (React + Vite)
        ↓
Context API + LocalStorage
        ↓
REST API (Express.js)
        ↓
In-Memory / JSON Data Store
```

---

## 📂 Project Structure

```bash id="w8q1mj"
pp-expert/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── data/
│   │   ├── hooks/
│   │   └── App.jsx
│
├── server/                     # Express backend
│   ├── routes/
│   ├── data/
│   └── server.js
│
└── README.md
```

---

## ⚙️ Tech Stack

| Layer      | Technology                  |
| ---------- | --------------------------- |
| Frontend   | React 18 + Vite             |
| Styling    | Tailwind CSS                |
| Routing    | React Router v6             |
| Charts     | Recharts                    |
| State Mgmt | Context API + localStorage  |
| Backend    | Node.js + Express           |
| Security   | Helmet + express-rate-limit |
| Logging    | Morgan                      |

---

## 📡 API Endpoints

| Method | Endpoint                | Description    |
| ------ | ----------------------- | -------------- |
| GET    | `/api/health`           | Health check   |
| GET    | `/api/courses`          | Fetch courses  |
| GET    | `/api/courses/:id`      | Course details |
| POST   | `/api/courses/:id/rate` | Submit rating  |
| POST   | `/api/contact`          | Contact form   |
| POST   | `/api/activity`         | Log activity   |
| GET    | `/api/activity/:userId` | User activity  |

---

## 🛠 Getting Started

### 1️⃣ Install dependencies

```bash id="9l27ik"
cd client && npm install
cd ../server && npm install
```

### 2️⃣ Run backend

```bash id="9o8y0k"
cd server
npm run dev
```

### 3️⃣ Run frontend

```bash id="5x0r7c"
cd client
npm run dev
```

---

## 📸 Screenshots

![homepage](image-2.png)

![coursepage](image-3.png)



```

---

## 📈 Portfolio Value

This project demonstrates:

* 🧠 Full-stack application design
* 🎯 Real-world EdTech feature implementation
* ⚡ Performance optimization (lazy loading, code splitting)
* 🎮 Gamification systems (points, badges, leaderboard)
* 📊 Data visualization with charts
* 🧩 Clean and scalable architecture

---

## 🚧 Future Improvements

* 🔐 Authentication (JWT / OAuth)
* 💾 Database integration (MongoDB / PostgreSQL)
* 💳 Payment gateway for premium courses
* 📱 Mobile app version
* 📥 PDF certificate generation

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Make changes
4. Submit a Pull Request

---

## 👨‍💻 Author

**Vinayak**
🔗 GitHub: https://github.com/vinushinde2525-sys

---

<p align="center">
  ⭐ Star this repository if you found it useful!
</p>
