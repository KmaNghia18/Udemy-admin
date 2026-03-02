# 🛡️ LMS Admin Dashboard

> **Author**: Tran Xuan Nghia — Hoc Vien Ky Thuat Mat Ma (Academy of Cryptography Techniques)

Admin dashboard for the Learning Management System, built with **React 19 + TypeScript + Ant Design 6 + Vite 7**.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Environment Variables](#-environment-variables)
- [Docker](#-docker)

---

## ✨ Features

### 📊 Dashboard

- Overview statistics (total users, courses, orders, revenue)
- Revenue charts with time-based filtering
- Recent activity feed

### 👤 User Management

- View, search, and filter all users
- Edit user profiles and roles
- Manage instructor applications (approve/reject)

### 📚 Course Management

- View all courses across the platform
- Approve, reject, or unpublish courses
- View course details, lessons, reviews, and statistics

### 🎓 Instructor Management

- View all instructor profiles
- Approve or revoke instructor status
- View instructor performance metrics

### 📦 Order Management

- View all orders across the platform
- Filter by status (pending, completed, refunded)
- Process refunds

### 💰 Pricing & Promotions

- **Price Tiers**: create and manage pricing levels
- **Coupons**: create discount codes with usage limits
- **Promotions**: site-wide or category-based discount campaigns

### 📂 Category Management

- Create hierarchical categories (parent/child)
- Upload category icons
- Drag & drop reorder

### ❓ FAQ Management

- System-wide FAQ management
- Course-specific FAQ creation

### 🔔 Notifications

- Admin notification center
- View all platform activity alerts

---

## 🛠 Tech Stack

| Component        | Technology                |
| ---------------- | ------------------------- |
| Framework        | React 19                  |
| Language         | TypeScript 5.9            |
| UI Library       | Ant Design 6              |
| State Management | Redux Toolkit (RTK Query) |
| Routing          | React Router DOM 7        |
| Charts           | Recharts 3                |
| Date Library     | Day.js                    |
| Build Tool       | Vite 7                    |

---

## 📁 Project Structure

```
LMS-admin/
├── src/
│   ├── app/              # Redux store configuration
│   │   ├── store.ts      # Redux store setup
│   │   └── baseApi.ts    # RTK Query base API
│   ├── components/       # Shared UI components
│   │   └── ProtectedRoute.tsx
│   ├── features/         # Feature modules (domain-based)
│   │   ├── auth/         # Login, authentication
│   │   ├── dashboard/    # Overview statistics & charts
│   │   ├── courses/      # Course management
│   │   ├── categories/   # Category hierarchy management
│   │   ├── instructors/  # Instructor approval & management
│   │   ├── orders/       # Order processing & refunds
│   │   ├── coupons/      # Discount code management
│   │   ├── promotions/   # Marketing campaigns
│   │   ├── priceTiers/   # Pricing level management
│   │   ├── faqs/         # FAQ management
│   │   └── notifications/# Admin notification center
│   ├── types/            # Shared TypeScript interfaces
│   ├── App.tsx           # Root component with routing
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── Dockerfile            # Multi-stage Docker build
├── nginx.conf            # Nginx config for production
├── .dockerignore         # Docker build exclusions
├── vite.config.ts        # Vite configuration
└── package.json
```

Each feature module follows this pattern:

```
features/<module>/
├── <Module>Page.tsx      # Main page component
└── <module>Api.ts        # RTK Query API slice
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** >= 9
- Backend server running at `http://localhost:3000`

### Installation

```bash
cd LMS-admin
npm install
```

### Development

```bash
npm run dev
```

The app runs at `http://localhost:5173` by default.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📜 Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start dev server         |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

---

## 🔐 Environment Variables

Create a `.env` file in the `LMS-admin` directory:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

---

## 🐳 Docker

### Build & Run

```bash
# Standalone
docker build -t lms-admin --build-arg VITE_API_URL=http://your-api-url/api/v1 .
docker run -p 5173:80 lms-admin

# Or via docker-compose (from project root)
docker compose up -d admin
```

The Docker image uses a multi-stage build:

1. **Build stage**: Node.js builds the Vite app
2. **Production stage**: Nginx serves the static files

---

## 🔗 API Integration

All API calls go through RTK Query (`baseApi.ts`). Authentication token is automatically injected into all requests via `prepareHeaders`.

### Feature API Files

| Feature       | API File               | Endpoints                       |
| ------------- | ---------------------- | ------------------------------- |
| Auth          | `auth/authApi.ts`      | Login, logout, get current user |
| Dashboard     | `dashboard/dashApi.ts` | Stats, revenue chart data       |
| Courses       | `courses/courseApi.ts` | CRUD, status management         |
| Categories    | `categories/*.ts`      | CRUD, tree structure            |
| Instructors   | `instructors/*.ts`     | List, approve, revoke           |
| Orders        | `orders/*.ts`          | List, filter, refund            |
| Coupons       | `coupons/*.ts`         | CRUD, validation                |
| Promotions    | `promotions/*.ts`      | CRUD, scope management          |
| Price Tiers   | `priceTiers/*.ts`      | CRUD                            |
| FAQs          | `faqs/*.ts`            | CRUD                            |
| Notifications | `notifications/*.ts`   | List, mark read, clear          |

---

## 📝 License

MIT
