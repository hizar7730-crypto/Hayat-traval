const { dbQuery } = require('../config/db');
const { sendStatusUpdateEmail } = require('../services/emailService');

async function getAdminMetrics(req, res, next) {
  try {
    const totalBookingsRow = await dbQuery.get('SELECT COUNT(*) as count FROM bookings');
    const pendingBookingsRow = await dbQuery.get("SELECT COUNT(*) as count FROM bookings WHERE status = 'Pending'");
    const confirmedBookingsRow = await dbQuery.get("SELECT COUNT(*) as count FROM bookings WHERE status = 'Confirmed'");
    const totalVisasRow = await dbQuery.get('SELECT COUNT(*) as count FROM visa_applications');
    const totalCustomersRow = await dbQuery.get("SELECT COUNT(*) as count FROM users WHERE role = 'customer'");
    const unreadMessagesRow = await dbQuery.get("SELECT COUNT(*) as count FROM contact_messages WHERE status = 'unread'");
    const revenueRow = await dbQuery.get("SELECT SUM(total_amount) as total FROM bookings WHERE status = 'Confirmed'");

    res.json({
      success: true,
      stats: {
        totalBookings: totalBookingsRow ? totalBookingsRow.count : 0,
        pendingBookings: pendingBookingsRow ? pendingBookingsRow.count : 0,
        confirmedBookings: confirmedBookingsRow ? confirmedBookingsRow.count : 0,
        totalVisas: totalVisasRow ? totalVisasRow.count : 0,
        totalCustomers: totalCustomersRow ? totalCustomersRow.count : 0,
        unreadMessages: unreadMessagesRow ? unreadMessagesRow.count : 0,
        totalRevenuePkr: revenueRow && revenueRow.total ? revenueRow.total : 0
      }
    });
  } catch (err) {
    next(err);
  }
}

async function getAllBookings(req, res, next) {
  try {
    const bookings = await dbQuery.all('SELECT * FROM bookings ORDER BY created_at DESC');
    res.json({ success: true, count: bookings.length, bookings });
  } catch (err) {
    next(err);
  }
}

async function updateBookingStatus(req, res, next) {
  try {
    const { reference } = req.params;
    const { status, payment_status } = req.body;

    const booking = await dbQuery.get('SELECT * FROM bookings WHERE booking_reference = ?', [reference]);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking reference not found.' });
    }

    await dbQuery.run(
      `UPDATE bookings SET 
      status = COALESCE(?, status),
      payment_status = COALESCE(?, payment_status),
      updated_at = CURRENT_TIMESTAMP
      WHERE booking_reference = ?`,
      [status, payment_status, reference]
    );

    if (status && booking.customer_email) {
      sendStatusUpdateEmail(booking.customer_email, booking.customer_name, reference, status).catch(console.error);
    }

    res.json({ success: true, message: `Booking ${reference} updated successfully.` });
  } catch (err) {
    next(err);
  }
}

async function getAllVisas(req, res, next) {
  try {
    const visas = await dbQuery.all('SELECT * FROM visa_applications ORDER BY created_at DESC');
    res.json({ success: true, count: visas.length, visas });
  } catch (err) {
    next(err);
  }
}

async function updateVisaStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status, admin_notes } = req.body;

    await dbQuery.run(
      'UPDATE visa_applications SET status = COALESCE(?, status), admin_notes = COALESCE(?, admin_notes) WHERE id = ?',
      [status, admin_notes, id]
    );

    res.json({ success: true, message: `Visa application ${id} status updated to ${status}.` });
  } catch (err) {
    next(err);
  }
}

async function getContactMessages(req, res, next) {
  try {
    const messages = await dbQuery.all('SELECT * FROM contact_messages ORDER BY created_at DESC');
    res.json({ success: true, messages });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAdminMetrics,
  getAllBookings,
  updateBookingStatus,
  getAllVisas,
  updateVisaStatus,
  getContactMessages
};
