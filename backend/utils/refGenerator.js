function generateBookingRef() {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `HTA-2026-${randomNum}`;
}

function generateVisaRef() {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `HTA-VISA-${randomNum}`;
}

module.exports = { generateBookingRef, generateVisaRef };
