# 🚗 DriveLux — Car Rental Website

Full-stack car rental web app built with React, Node.js, Express, and MongoDB Atlas.

---

## 📁 Project Structure

```
car-rental/
├── backend/          # Node.js + Express API
│   ├── models/       # MongoDB Mongoose models
│   ├── routes/       # API routes
│   ├── middleware/   # Auth middleware
│   ├── server.js     # Entry point
│   ├── seed.js       # Database seeder
│   └── .env          # Environment variables
└── frontend/         # React app
    └── src/
        ├── pages/    # All pages
        ├── components/
        ├── context/  # Auth context
        └── utils/    # Axios instance
```

---

## ⚙️ Prerequisites

Make sure you have installed:
- **Node.js** v18+ → https://nodejs.org
- **MongoDB Atlas** account with connection string ready

---

## 🚀 Setup & Run

### Step 1 — Backend Setup

```bash
cd backend
npm install
node seed.js        # Seeds 8 cars + admin user into MongoDB
npm run dev         # Starts backend on http://localhost:5000
```

### Step 2 — Frontend Setup (new terminal)

```bash
cd frontend
npm install
npm start           # Starts React app on http://localhost:3000
```

---

## 🔑 Default Admin Login

| Field    | Value                  |
|----------|------------------------|
| Email    | admin@carrental.com    |
| Password | Admin@123              |

---

## 📄 Pages

| Page           | Route          | Auth Required |
|----------------|----------------|---------------|
| Home           | /              | No            |
| Login          | /login         | No            |
| Sign Up        | /signup        | No            |
| Car Listing    | /cars          | No            |
| Car Details    | /cars/:id      | No            |
| Book a Car     | /book/:id      | Yes           |
| My Orders      | /orders        | Yes           |
| Profile        | /profile       | Yes           |

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint             | Description     |
|--------|----------------------|-----------------|
| POST   | /api/auth/register   | Register user   |
| POST   | /api/auth/login      | Login user      |

### Cars
| Method | Endpoint       | Description          |
|--------|----------------|----------------------|
| GET    | /api/cars      | Get all cars         |
| GET    | /api/cars/:id  | Get single car       |
| POST   | /api/cars      | Add car (admin)      |
| PUT    | /api/cars/:id  | Update car (admin)   |
| DELETE | /api/cars/:id  | Delete car (admin)   |

### Bookings
| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| POST   | /api/bookings             | Create booking       |
| GET    | /api/bookings/my          | My bookings          |
| GET    | /api/bookings             | All bookings (admin) |
| PUT    | /api/bookings/:id/status  | Update status        |
| DELETE | /api/bookings/:id         | Delete booking       |

### Users
| Method | Endpoint             | Description          |
|--------|----------------------|----------------------|
| GET    | /api/users/profile   | Get my profile       |
| PUT    | /api/users/profile   | Update profile       |
| PUT    | /api/users/password  | Change password      |

---

## 🛠️ Tech Stack

| Layer     | Technology                     |
|-----------|--------------------------------|
| Frontend  | React 18, React Router v6      |
| Styling   | Pure CSS with CSS Variables    |
| Backend   | Node.js, Express               |
| Database  | MongoDB Atlas + Mongoose       |
| Auth      | JWT + bcryptjs                 |
| HTTP      | Axios                          |
| Toast     | react-hot-toast                |
