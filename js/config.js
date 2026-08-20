/* ==========================================================================
   HAYAT TRAVEL AGENCY — CENTRAL CONFIGURATION SOURCE
   ========================================================================== */

const HTA_CONFIG = {
  companyName: "Hayat Travel Agency",
  tagline: "Your Journey, Our Responsibility",
  phone: "+92 300 1234567",
  whatsappNumber: "923001234567",
  email: "info@hayattravel.pk",
  address: "Main Boulevard, Gulberg III, Lahore, Punjab, Pakistan",
  openingHours: "Monday - Saturday: 09:00 AM - 08:00 PM",
  apiBaseUrl: window.location.origin.includes('localhost') ? 'http://localhost:5000/api' : '/api',
  currency: {
    default: "PKR",
    supported: ["PKR", "USD", "AED", "SAR"]
  }
};
