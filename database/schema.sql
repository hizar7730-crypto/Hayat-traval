-- Hayat Travel Agency Relational Database Schema

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT DEFAULT 'customer', -- 'customer' or 'admin'
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Destinations Table
CREATE TABLE IF NOT EXISTS destinations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  description TEXT,
  image TEXT NOT NULL,
  start_price REAL DEFAULT 0,
  rating REAL DEFAULT 4.8,
  featured INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 3. Packages Table
CREATE TABLE IF NOT EXISTS packages (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  destination TEXT NOT NULL,
  category TEXT NOT NULL,
  duration TEXT NOT NULL,
  price REAL NOT NULL,
  currency TEXT DEFAULT 'PKR',
  hotel TEXT NOT NULL,
  flight TEXT DEFAULT 'Direct Flight Included',
  transport TEXT DEFAULT 'Luxury Transport Included',
  meals TEXT DEFAULT 'Daily Breakfast',
  rating REAL DEFAULT 4.8,
  description TEXT,
  inclusions TEXT, -- JSON String Array
  exclusions TEXT, -- JSON String Array
  itinerary TEXT,  -- JSON String Array
  image TEXT NOT NULL,
  available INTEGER DEFAULT 1,
  featured INTEGER DEFAULT 0,
  haram_distance TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 4. Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_reference TEXT UNIQUE NOT NULL,
  user_id INTEGER,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  package_id TEXT,
  package_name TEXT NOT NULL,
  destination TEXT,
  travelers INTEGER DEFAULT 1,
  departure_date TEXT NOT NULL,
  return_date TEXT,
  total_amount REAL NOT NULL,
  currency TEXT DEFAULT 'PKR',
  special_requirements TEXT,
  status TEXT DEFAULT 'Pending', -- 'Pending', 'Confirmed', 'Cancelled', 'Completed'
  payment_status TEXT DEFAULT 'Unpaid', -- 'Unpaid', 'Pending Verification', 'Paid', 'Refunded'
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 5. Visa Applications Table
CREATE TABLE IF NOT EXISTS visa_applications (
  id TEXT PRIMARY KEY,
  user_id INTEGER,
  applicant_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  country TEXT NOT NULL,
  visa_type TEXT DEFAULT 'Tourist',
  travel_date TEXT NOT NULL,
  document_path TEXT,
  message TEXT,
  status TEXT DEFAULT 'Pending', -- 'Pending', 'Reviewing', 'Approved', 'Rejected'
  admin_notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 6. Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread', -- 'unread', 'read'
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 7. Reviews Table
CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  customer_name TEXT NOT NULL,
  customer_avatar TEXT,
  city TEXT,
  package_name TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT NOT NULL,
  approved INTEGER DEFAULT 0, -- 0 for pending admin approval, 1 for published
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 8. Payments Table
CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_reference TEXT NOT NULL,
  user_id INTEGER,
  amount REAL NOT NULL,
  currency TEXT DEFAULT 'PKR',
  payment_method TEXT NOT NULL, -- 'Bank Transfer', 'Cash', 'Online Credit Card'
  transaction_id TEXT,
  proof_file TEXT,
  status TEXT DEFAULT 'Pending Verification', -- 'Pending Verification', 'Paid', 'Failed'
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 9. Favorites Table
CREATE TABLE IF NOT EXISTS user_favorites (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  destination_name TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE(user_id, destination_name)
);

-- 10. Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER, -- NULL for admin notifications
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'info',
  is_read INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
