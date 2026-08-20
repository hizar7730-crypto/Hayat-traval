function generateWhatsAppBookingLink(booking) {
  const phone = process.env.WHATSAPP_NUMBER || '923001234567';
  
  const text = `Assalam o Alaikum Hayat Travel Agency,

New Booking Request

Booking ID: ${booking.booking_reference}
Customer: ${booking.customer_name}
Phone: ${booking.customer_phone}
Package: ${booking.package_name}
Destination: ${booking.destination || 'N/A'}
Travelers: ${booking.travelers} Persons
Departure: ${booking.departure_date}
Amount: PKR ${booking.total_amount ? booking.total_amount.toLocaleString() : 'N/A'}

Please confirm my booking.`;

  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${phone}?text=${encodedText}`;
}

module.exports = { generateWhatsAppBookingLink };
