const { dbQuery } = require('../config/db');
const { generateBookingRef } = require('../utils/refGenerator');
const { sendBookingConfirmationEmail } = require('../services/emailService');
const { generateWhatsAppBookingLink } = require('../services/whatsappService');

async function createBooking(req, res, next) {
  try {
    const {
      customer_name,
      customer_phone,
      customer_email,
      package_id,
      package_name,
      destination,
      travelers,
      departure_date,
      return_date,
      total_amount,
      special_requirements
    } = req.body;

    if (!customer_name || !customer_phone || !customer_email || !package_name || !departure_date) {
      return res.status(400).json({ success: false, message: 'Please complete all required booking fields.' });
    }

    const booking_reference = generateBookingRef();
    const userId = req.user ? req.user.id : null;
    const finalAmount = total_amount || 185000;

    const result = await dbQuery.run(
      `INSERT INTO bookings 
      (booking_reference, user_id, customer_name, customer_phone, customer_email, package_id, package_name, destination, travelers, departure_date, return_date, total_amount, special_requirements, status, payment_status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        booking_reference,
        userId,
        customer_name,
        customer_phone,
        customer_email,
        package_id || null,
        package_name,
        destination || 'Selected Tour',
        travelers || 1,
        departure_date,
        return_date || null,
        finalAmount,
        special_requirements || '',
        'Pending',
        'Unpaid'
      ]
    );

    const bookingObj = {
      id: result.id,
      booking_reference,
      customer_name,
      customer_phone,
      customer_email,
      package_name,
      destination,
      travelers,
      departure_date,
      total_amount: finalAmount
    };

    sendBookingConfirmationEmail(bookingObj).catch(console.error);

    const whatsappUrl = generateWhatsAppBookingLink(bookingObj);

    res.status(201).json({
      success: true,
      message: 'Booking request submitted successfully!',
      booking: bookingObj,
      whatsappUrl
    });
  } catch (err) {
    next(err);
  }
}

async function getMyBookings(req, res, next) {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }

    const bookings = await dbQuery.all(
      'SELECT * FROM bookings WHERE user_id = ? OR customer_email = ? ORDER BY created_at DESC',
      [req.user.id, req.user.email]
    );

    res.json({ success: true, bookings });
  } catch (err) {
    next(err);
  }
}

async function getBookingDetails(req, res, next) {
  try {
    const { reference } = req.params;
    const booking = await dbQuery.get('SELECT * FROM bookings WHERE booking_reference = ?', [reference]);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking reference not found.' });
    }

    res.json({ success: true, booking });
  } catch (err) {
    next(err);
  }
}

module.exports = { createBooking, getMyBookings, getBookingDetails };
