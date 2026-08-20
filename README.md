# Hayat Travel Agency — Full-Stack Web Application (v2.0)

**Tagline:** "Your Journey, Our Responsibility"

Hayat Travel Agency is a production-grade **Full-Stack Travel Agency System** featuring a high-end **HTML5 / CSS3 / Vanilla JS** frontend paired with a robust **Node.js / Express.js REST API**, **SQLite/MySQL relational database**, **JWT authentication**, **file upload handling**, **email notification system**, and **admin console**.

---

## 🌟 Key Architecture & Capabilities

1. **Frontend Aesthetics & UI Integrity**:
   - Preserved luxury design system (Deep Navy `#0a192f`, Sky Blue `#00a8ff`, Gold `#d4af37`).
   - Dark/Light mode toggle with persistence.
   - Dual Language Support: **English** and **Urdu** with full **RTL (`dir="rtl"`)** font and layout re-alignment.
   - Real-time Currency Conversion: **PKR, USD, AED, and SAR**.

2. **Backend & Database**:
   - **Node.js & Express REST API**: Multi-tier architecture (`controllers/`, `routes/`, `middleware/`, `services/`, `utils/`).
   - **Database (`database/schema.sql` & `database/seed.sql`)**: Relational tables for `users`, `bookings`, `packages`, `destinations`, `visa_applications`, `contact_messages`, `reviews`, `payments`, and `notifications`.
   - **Auto-Initialization**: Automatic schema creation and seed data execution on server startup (`npm start`).

3. **Authentication & Role Authorization**:
   - Customer Registration & Login (`bcryptjs` password hashing, JWT bearer token).
   - Admin Login Guard: `admin.html` and `/api/admin/*` endpoints strictly protected by `requireAdmin` middleware.

4. **Integrated Features & REST APIs**:
   - **Real Booking System**: Submits to `/api/bookings`, generates unique reference `HTA-2026-XXXXX`, sends confirmation email & formatted WhatsApp chat link.
   - **Visa Application & File Uploads**: `multer` middleware handles document uploads (Passport/CNIC PDF or images up to 5MB).
   - **Customer Portal (`dashboard.html`)**: View bookings, print confirmation vouchers, and view visa application status.
   - **Admin Management Console (`admin.html`)**: Live KPI metrics, booking status manager (Pending -> Confirmed -> Cancelled), package CRUD forms, visa reviewer.
   - **Legal Pages**: `privacy.html`, `terms.html`, `refund-policy.html`, and `cancellation-policy.html`.

---

## 🔑 Default Seed Admin Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Super Administrator** | `admin@hayattravel.pk` | `admin123` |
| **Demo Customer** | `customer@hayattravel.pk` | `customer123` |

---

## 📁 File Structure

```text
hayat-travel-agency/
├── backend/
│   ├── server.js                # Express REST API Entry Point
│   ├── config/                  # Database Connection & Config
│   ├── controllers/             # Auth, Booking, Package, Visa, Contact & Admin Controllers
│   ├── middleware/              # JWT Auth, Admin Guard, Multer Upload, Error Handler
│   ├── routes/                  # REST API Route Declarations
│   ├── services/                # Email, WhatsApp, Payment, Currency Services
│   └── utils/                   # Password Hash, JWT, Reference Generator
├── database/
│   ├── schema.sql               # Relational SQL Database Schema
│   └── seed.sql                 # Initial Seed Data (Admin, Packages, Destinations)
├── uploads/                     # Secure Passport/CNIC Document Storage
├── css/                         # Core, Responsive & Admin Stylesheets
├── js/
│   ├── config.js                # Centralized Company Config Source
│   ├── api.js                   # REST API Client (Fetch Adapter)
│   ├── auth.js                  # Authentication & Modal System
│   ├── main.js                  # Theme, Language, Currency & UI Engine
│   ├── packages.js              # Package Directory & Modal Builder
│   ├── booking.js               # Reservation & Visa Upload Handlers
│   ├── dashboard.js             # Customer Portal Renderer
│   └── admin.js                 # Admin Console Metrics & Actions
├── index.html                   # Main Landing Page
├── about.html                   # About Company
├── destinations.html            # Destination Explorer
├── packages.html                # Tour Packages Catalog
├── services.html                # Flight & Hotel Search Simulators
├── umrah.html                   # Blessed Umrah Packages
├── hajj.html                    # Official Hajj Packages
├── visa.html                    # Visa Assistance
├── gallery.html                 # Masonry Lightbox Gallery
├── contact.html                 # Contact Us
├── dashboard.html               # Customer Portal
├── admin.html                   # Admin Management Console
├── privacy.html                 # Privacy Policy
├── terms.html                   # Terms & Conditions
├── refund-policy.html           # Refund Policy
├── cancellation-policy.html     # Cancellation Policy
├── .env.example
├── package.json
└── README.md
```

---

## 🛠️ Quick Start Guide

### 1. Installation
Ensure Node.js (v16+) is installed on your machine. In the project root, run:

```bash
npm install
```

### 2. Launch Full-Stack Server
Start the Express server and auto-initialize the database:

```bash
npm start
```

### 3. Open Application
Navigate to `http://localhost:5000` in your web browser:
- Main Landing Page: `http://localhost:5000/index.html`
- Customer Portal: `http://localhost:5000/dashboard.html`
- Admin Console: `http://localhost:5000/admin.html` (Login with `admin@hayattravel.pk` / `admin123`)
