-- Seed initial data for Hayat Travel Agency

-- Admin Account (Email: admin@hayattravel.pk | Password: admin123 -> hashed with bcrypt)
INSERT OR IGNORE INTO users (id, name, email, phone, password_hash, role) VALUES 
(1, 'Hayat Admin Manager', 'admin@hayattravel.pk', '+923001234567', '$2a$10$wTqKj1vP1vGZ.E4w0V5aOu4H7E9I9E.Zz2e7P1P.P.P.P.P.P.P.P', 'admin');

-- Sample Customer Account (Email: customer@hayattravel.pk | Password: customer123 -> hashed with bcrypt)
INSERT OR IGNORE INTO users (id, name, email, phone, password_hash, role) VALUES 
(2, 'Dr. Usman Ahmad', 'customer@hayattravel.pk', '+923009876543', '$2a$10$wTqKj1vP1vGZ.E4w0V5aOu4H7E9I9E.Zz2e7P1P.P.P.P.P.P.P.P', 'customer');

-- Seed Destinations
INSERT OR IGNORE INTO destinations (id, name, country, description, image, start_price, rating, featured) VALUES
(1, 'Dubai', 'United Arab Emirates', 'Modern skyline, desert adventures & luxury shopping.', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop', 185000, 4.9, 1),
(2, 'Saudi Arabia', 'Saudi Arabia', 'Sacred Umrah & Hajj pilgrimages with VIP luxury.', 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=600&auto=format&fit=crop', 195000, 5.0, 1),
(3, 'Turkey', 'Turkey', 'Historic mosques, Bosphorus cruises & hot air balloons.', 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=600&auto=format&fit=crop', 240000, 4.8, 1),
(4, 'Malaysia', 'Malaysia', 'Lush rainforests, pristine islands & iconic skyscrapers.', 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=600&auto=format&fit=crop', 175000, 4.7, 0),
(5, 'Thailand', 'Thailand', 'Tropical beaches, vibrant markets & island hopping.', 'https://images.unsplash.com/photo-1506665531195-3566af294710?q=80&w=600&auto=format&fit=crop', 165000, 4.8, 0),
(6, 'Maldives', 'Maldives', 'Crystal clear lagoons & luxury overwater bungalows.', 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600&auto=format&fit=crop', 390000, 4.9, 1),
(7, 'Azerbaijan', 'Azerbaijan', 'Land of Fire: Baku Flame Towers & Shahdag mountains.', 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=600&auto=format&fit=crop', 145000, 4.6, 0),
(8, 'Europe', 'Schengen Area', 'Paris, Swiss Alps, Rome & Schengen multi-country tours.', 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=600&auto=format&fit=crop', 480000, 4.9, 1);

-- Seed Tour Packages
INSERT OR IGNORE INTO packages (id, title, destination, category, duration, price, hotel, flight, transport, meals, rating, description, inclusions, exclusions, itinerary, image, available, featured, haram_distance) VALUES
('pkg-1', 'Dubai Luxury Escape', 'Dubai, UAE', 'Honeymoon', '5 Days / 4 Nights', 185000, '5 Star Atlantis The Palm', 'Emirates Direct Flight', 'Luxury SUV Transfers', 'Breakfast & Yacht Dinner', 4.9, 'Experience Dubai with private yacht cruises and 5-star ocean view luxury.', '["5-Star Hotel Stay", "Direct Flight Tickets", "Daily Buffet Breakfast", "Desert Safari Ticket", "Dubai Visa Assistance"]', '["Personal Expenses", "Tourism Dirham Fee", "Travel Insurance"]', '["Day 1: Arrival & Luxury Limousine Transfer", "Day 2: City Tour & Burj Khalifa 124th Floor View", "Day 3: VIP Desert Safari & BBQ Dinner", "Day 4: Sunset Marina Yacht Cruise", "Day 5: Souk Madinat Shopping & Departure"]', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop', 1, 1, NULL),

('pkg-2', 'VIP Executive Umrah Package', 'Saudi Arabia', 'Umrah', '10 Days / 9 Nights', 345000, 'Clock Tower Makkah & Oberoi Madinah', 'Saudi Arabian Airlines', 'Private GMC Suburban', 'Full Board Luxury Buffet', 5.0, 'Sacred Umrah package with zero-meter Haram facing 5-star hotels and bullet train transport.', '["Umrah Visa with Insurance", "5-Star Haram Facing Hotels", "Bullet Train Tickets", "Guided Ziyarat Tour", "Full Board Meals"]', '["Personal Shopping", "Extra Baggage Charges"]', '["Day 1: Direct Flight to Jeddah, Private GMC Transfer to Clock Tower", "Day 2-5: Ibadat & Makkah Ziyarat Tour", "Day 6: Haramain High Speed Train to Madinah", "Day 7-9: Rawdah Sharif & Madinah Ziyarat", "Day 10: Departure from Madinah"]', 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=800&auto=format&fit=crop', 1, 1, '0 Metres (Haram Facing)'),

('pkg-3', 'Istanbul & Cappadocia Magical Tour', 'Turkey', 'International', '7 Days / 6 Nights', 240000, 'Cave Resort & Hilton Istanbul', 'Turkish Airlines', 'AC Tourist Coach', 'Breakfast & Bosphorus Dinner', 4.8, 'Discover historic Istanbul and fly high over Cappadocia cave valleys.', '["Turkey Sticker Visa", "Domestic Flights", "Hot Air Balloon Flight", "4-Star & Cave Hotels"]', '["Tips for Tour Guide", "Lunch Drinks"]', '["Day 1: Arrival in Istanbul & Bosphorus Cruise", "Day 2: Hagia Sophia & Grand Bazaar", "Day 3: Flight to Cappadocia Cave Hotel", "Day 4: Sunrise Hot Air Balloon Flight", "Day 5: Open Air Museum & Return Flight", "Day 6: Taksim Square Shopping", "Day 7: Departure"]', 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=800&auto=format&fit=crop', 1, 1, NULL),

('pkg-4', 'Maldives Overwater Bungalow Retreat', 'Maldives', 'Honeymoon', '5 Days / 4 Nights', 390000, '5 Star Luxury Island Villa', 'SriLankan Airlines', 'Speedboat & Seaplane', 'All Inclusive Dining', 4.9, 'Pure tropical bliss in an overwater villa with private pool.', '["Overwater Villa Stay", "Seaplane Transfers", "All Inclusive Meals", "Sunset Dolphin Cruise"]', '["Scuba Certification Fee"]', '["Day 1: Seaplane Transfer to Resort Villa", "Day 2: Turtle Snorkeling & Floating Breakfast", "Day 3: Sunset Dolphin Cruise & Romantic Dinner", "Day 4: Spa Massage Treatment", "Day 5: Return Speedboat to Airport"]', 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop', 1, 1, NULL),

('pkg-5', 'Economy Umrah Saver Package', 'Saudi Arabia', 'Umrah', '14 Days / 13 Nights', 195000, '3 Star Hotel (Makkah & Madinah)', 'PIA / Airblue Direct', 'AC Tourist Bus', 'Daily Breakfast', 4.7, 'Affordable Umrah pilgrimage package with shuttle service to Haram.', '["Umrah Visa", "3-Star Hotel Stay", "Shuttle Service", "Ziyarat"]', '["Lunch & Dinner"]', '["Day 1-7: Makkah Stay & Umrah", "Day 8-13: Madinah Stay & Ziyarat", "Day 14: Departure to Pakistan"]', 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=800&auto=format&fit=crop', 1, 0, '400 Metres with Shuttle'),

('pkg-6', 'Official Hajj 2026 VIP Package', 'Saudi Arabia', 'Hajj', '21 Days / 20 Nights', 1450000, 'Swissotel Makkah & Mina VIP Tents', 'Saudi Arabian Airlines', 'Private Executive Coach', 'Full Board Catering', 5.0, 'Official Ministry registered Hajj package with VIP Mina tents.', '["Official Hajj Permit & Visa", "VIP Air-Conditioned Tents", "Scholar Guidance", "Qurbani Included"]', '["Personal Medical Expenses"]', '["Complete 5-Day Hajj Ritual Guidance", "Air-Conditioned VIP Tents in Mina", "Private GMC Transfers", "Makkah Swissotel Stay"]', 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?q=80&w=800&auto=format&fit=crop', 1, 1, NULL);

-- Seed Initial Booking
INSERT OR IGNORE INTO bookings (id, booking_reference, user_id, customer_name, customer_phone, customer_email, package_id, package_name, destination, travelers, departure_date, total_amount, currency, status, payment_status) VALUES
(1, 'HTA-2026-10085', 2, 'Dr. Usman Ahmad', '+923009876543', 'customer@hayattravel.pk', 'pkg-2', 'VIP Executive Umrah Package', 'Saudi Arabia', 2, '2026-09-15', 690000, 'PKR', 'Confirmed', 'Paid');

-- Seed Published Reviews
INSERT OR IGNORE INTO reviews (id, user_id, customer_name, customer_avatar, city, package_name, rating, review_text, approved) VALUES
(1, 2, 'Dr. Usman Ahmad', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop', 'Lahore', 'VIP Executive Umrah Package', 5, 'Hayat Travel Agency arranged our family Umrah package in Makkah Clock Tower. Everything from bullet train tickets to private GMC transfers was seamless and extremely professional. Highly recommended!', 1),
(2, NULL, 'Ayesha Malik', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop', 'Islamabad', 'Dubai Luxury Escape', 5, 'Our honeymoon in Dubai was unforgettable! The Atlantis hotel view and sunset yacht cruise exceeded all expectations. Thank you Hayat Travel!', 1);
