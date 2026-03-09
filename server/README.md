# StayEase — Backend API

Express + MongoDB REST API for the StayEase PG management platform.

---

## Setup

```bash
cd server
npm install

cp .env.example .env
# Fill in your MONGO_URI and JWT_SECRET

mkdir uploads   # for image storage

npm run dev     # starts on http://localhost:5000
```

---

## Folder Structure

```
server/
├── index.js                  ← entry point
├── config/
│   └── db.js                 ← MongoDB connection
├── models/
│   ├── User.js
│   ├── PG.js
│   ├── Booking.js
│   ├── Payment.js
│   └── Issue.js
├── controllers/
│   ├── authController.js
│   ├── pgController.js
│   ├── bookingController.js
│   ├── paymentController.js
│   └── issueController.js
├── middleware/
│   ├── authMiddleware.js     ← JWT protect + role restrict
│   ├── errorMiddleware.js    ← global error handler
│   └── uploadMiddleware.js   ← multer image upload
└── routes/
    ├── authRoutes.js
    ├── pgRoutes.js
    ├── bookingRoutes.js
    ├── paymentRoutes.js
    ├── userRoutes.js
    └── issueRoutes.js
```

---

## API Reference

### Auth — `/api/auth`

| Method | Endpoint         | Auth     | Description          |
|--------|-----------------|----------|----------------------|
| POST   | `/register`     | Public   | Register new user    |
| POST   | `/login`        | Public   | Login, returns JWT   |
| GET    | `/me`           | Private  | Get current user     |

**Register body:** `{ name, email, password }`  
**Login body:** `{ email, password }`  
**Token:** All private routes need `Authorization: Bearer <token>` header.

---

### PGs — `/api/pgs`

| Method | Endpoint             | Auth     | Description               |
|--------|---------------------|----------|---------------------------|
| GET    | `/`                 | Public   | Get all PGs (filterable)  |
| POST   | `/`                 | Private  | Create PG listing         |
| GET    | `/my-listings`      | Private  | Owner's own listings      |
| GET    | `/:id`              | Public   | Get single PG             |
| PUT    | `/:id`              | Private  | Update PG (owner only)    |
| DELETE | `/:id`              | Private  | Delete PG (owner only)    |

**Query params for GET /:** `?search=bangalore&type=Boys&amenities=WiFi,AC&minRent=5000&maxRent=15000`

---

### Bookings — `/api/bookings`

| Method | Endpoint              | Auth    | Description                    |
|--------|-----------------------|---------|--------------------------------|
| POST   | `/`                   | Private | Create booking request         |
| GET    | `/my`                 | Private | Tenant's all bookings          |
| GET    | `/pg/:pgId`           | Private | All bookings for a PG (owner)  |
| PATCH  | `/:id/status`         | Private | Approve/reject booking (owner) |
| PATCH  | `/:id/cancel`         | Private | Cancel booking (tenant)        |

**POST body:** `{ pg_id }`  
**PATCH status body:** `{ status: "approved" | "rejected" }`

---

### Payments — `/api/payments`

| Method | Endpoint   | Auth    | Description              |
|--------|-----------|---------|--------------------------|
| POST   | `/`        | Private | Pay rent                 |
| GET    | `/:id`     | Private | Get payment / invoice    |

**POST body:** `{ pg_id, amount, month }` e.g. `{ pg_id: "...", amount: 8000, month: "March 2026" }`

---

### User Shortcuts — `/api/user` *(matches frontend fetch calls)*

| Method | Endpoint          | Auth    | Description               |
|--------|------------------|---------|---------------------------|
| GET    | `/current-stay`  | Private | Active stay PG details    |
| GET    | `/payments`      | Private | All user payments         |

---

### Issues — `/api/issues`

| Method | Endpoint          | Auth    | Description                  |
|--------|------------------|---------|------------------------------|
| POST   | `/`              | Private | Raise an issue               |
| GET    | `/my`            | Private | Tenant's issues              |
| GET    | `/pg/:pgId`      | Private | All issues for a PG (owner)  |
| PATCH  | `/:id/status`    | Private | Update status (owner)        |

**POST body:** `{ pg_id, type, description }`  
**Types:** `Maintenance | WiFi / Internet | Food Quality | Security | Other`

---

## Frontend Integration

The frontend sends the JWT as a Bearer token. Store it in `localStorage` after login:

```js
// After login/register response:
localStorage.setItem('token', data.token);

// Add to all API calls:
headers: {
  'Authorization': `Bearer ${localStorage.getItem('token')}`
}
```

Update the `useAppData` hook and `fetch` calls to include this header.
