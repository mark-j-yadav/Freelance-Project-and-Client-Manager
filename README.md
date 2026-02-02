# 🚀 Freelance Project & Client Manager Dashboard

A modern **frontend-only SaaS-style dashboard** built with **React + Redux Toolkit**, designed to manage **projects, clients, payments, and earnings** without any backend.

This project is perfect for:
- 💼 Freelancers
- 🧑‍💻 Agencies
- 📊 Portfolio showcase
- 🧠 Learning advanced React hooks & Redux Toolkit

---

## ✨ Features

### 📁 Project Management
- Add, update, delete projects
- Track project status (Active / Completed)
- Filter & search projects (performance optimized)

### 👥 Client Management
- Manage client list
- Link clients to projects

### 💰 Payments & Earnings
- Payment records with Redux slice
- Earnings analytics
- Monthly earnings chart (frontend-only)

### 📊 Dashboard Analytics
- Summary cards (Total / Active / Completed projects)
- Earnings chart visualization

---

## 🧠 Advanced React Hooks Used

This project intentionally uses **most important React hooks**:

- `useState`
- `useEffect`
- `useMemo`
- `useCallback`
- `useDeferredValue` 🔥
- `useSelector`
- `useDispatch`
- Custom Hook → `useLocalStorage`

---

## 🛠 Tech Stack

| Technology | Usage |
|---------|------|
| React 18 | UI |
| Redux Toolkit | State management |
| React Redux | Store connection |
| Framer Motion | Animations |
| Tailwind CSS | Modern UI |
| Lucide Icons | Icons |
| Recharts | Earnings Chart |
| Vite | Fast build tool |

---

## 📂 Folder Structure

```bash
src/
│── app/
│   └── store.js
│
│── features/
│   ├── projects/
│   │   └── projectsSlice.js
│   ├── clients/
│   │   └── clientsSlice.js
│   ├── payments/
│   │   └── paymentsSlice.js
│
│── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── SummaryCards.jsx
│   ├── EarningsChart.jsx
│   ├── PaymentForm.jsx
│
│── hooks/
│   └── useLocalStorage.js
│
│── pages/
│   ├── Dashboard.jsx
│   ├── Projects.jsx
│   ├── Payments.jsx
│
│── App.jsx
│── main.jsx
▶️ Getting Started
1️⃣ Clone Repository
git clone https://github.com/your-username/freelance-dashboard.git
cd freelance-dashboard

2️⃣ Install Dependencies
npm install

3️⃣ Start Development Server
npm run dev

⚙️ Redux Store Setup
import { configureStore } from "@reduxjs/toolkit";
import projectsReducer from "../features/projects/projectsSlice";
import clientsReducer from "../features/clients/clientsSlice";
import paymentsReducer from "../features/payments/paymentsSlice";

export const store = configureStore({
  reducer: {
    projects: projectsReducer,
    clients: clientsReducer,
    payments: paymentsReducer,
  },
});

🎯 Learning Outcomes

Real-world Redux Toolkit usage

Defensive state handling (no crashes)

Optimized filtering with useDeferredValue

Clean UI + animations

SaaS-style project architecture

🚫 No Backend?

Yes ✅
This project is 100% frontend-only
State is managed using Redux + LocalStorage

🌟 Ideal For

GitHub portfolio

Fiverr / Upwork profile

Interview discussion project

React + Redux practice

📌 Future Improvements

Auth system

Backend (Node / Firebase)

Charts & reports export

Dark / Light mode toggle

🧑‍💻 Author

Mark J Yadav
Frontend Developer | React | Redux | UI Engineering

If you like this project, ⭐ star the repo and share it 🚀


