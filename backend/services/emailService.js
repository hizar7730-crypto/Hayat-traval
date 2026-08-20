/* ==========================================================================
   HAYAT TRAVEL AGENCY — TRANSACTIONAL EMAIL SERVICE
   ========================================================================== */

async function sendEmail({ to, subject, html }) {
  // In development/production without SMTP credentials, log formatted email to console
  console.log('--------------------------------------------------');
  console.log(`✉️ EMAIL NOTIFICATION SENT TO: ${to}`);
  console.log(`SUBJECT: ${subject}`);
  console.log(`CONTENT SUMMARY:\n${html.replace(/<[^>]*>?/gm, ' ').substring(0, 150)}...`);
  console.log('--------------------------------------------------');
  return true;
}

function sendWelcomeEmail(userEmail, userName) {
  return sendEmail({
    to: userEmail,
    subject: 'Welcome to Hayat Travel Agency',
    html: `
      <h2>Assalam o Alaikum ${userName},</h2>
      <p>Thank you for registering with <strong>Hayat Travel Agency</strong> — Your Journey, Our Responsibility.</p>
      <p>You can now log in to your customer portal to explore luxury packages, track bookings, and manage visa applications.</p>
    `
  });
}

function sendBookingConfirmationEmail(booking) {
  return sendEmail({
    to: booking.customer_email,
    subject: `Booking Request Received - ${booking.booking_reference}`,
    html: `
      <h2>Assalam o Alaikum ${booking.customer_name},</h2>
      <p>We have received your booking request for <strong>${booking.package_name}</strong>.</p>
      <p><strong>Booking Reference:</strong> ${booking.booking_reference}</p>
      <p><strong>Travelers:</strong> ${booking.travelers}</p>
      <p><strong>Departure Date:</strong> ${booking.departure_date}</p>
      <p>Our travel consultant will contact you shortly to finalize your itinerary.</p>
    `
  });
}

function sendStatusUpdateEmail(email, name, ref, status) {
  return sendEmail({
    to: email,
    subject: `Update on Booking ${ref}`,
    html: `
      <h2>Dear ${name},</h2>
      <p>Your booking <strong>${ref}</strong> status has been updated to: <strong>${status}</strong>.</p>
      <p>Log in to your customer portal to view updated details and printable vouchers.</p>
    `
  });
}

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendBookingConfirmationEmail,
  sendStatusUpdateEmail
};
