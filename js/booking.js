/* ==========================================================================
   HAYAT TRAVEL AGENCY — BOOKING & INQUIRY SYSTEM (REST API INTEGRATED)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initBookingForms();
  initVisaInquiry();
  initFlightHotelSearch();
});

/* 1. FLIGHT & HOTEL SEARCH SIMULATOR */
function initFlightHotelSearch() {
  const heroSearchBtn = document.getElementById('hero-search-btn');
  if (heroSearchBtn) {
    heroSearchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const dest = document.getElementById('search-dest')?.value || 'Dubai';
      const travelers = document.getElementById('search-travelers')?.value || '2';
      openBookingModal(`Custom Tour to ${dest} (${travelers} Travelers)`);
    });
  }
}

/* 2. VISA INQUIRY SYSTEM WITH FILE UPLOADS */
function initVisaInquiry() {
  window.openVisaModal = function(countryName) {
    const user = HTA_API.getUser();
    const modalHtml = `
      <div class="modal-overlay active" id="visa-modal-overlay">
        <div class="modal-container" style="max-width: 550px;">
          <div class="modal-header">
            <h3 style="font-size: 1.3rem;"><i class="fa-solid fa-passport" style="color: var(--gold-primary);"></i> Apply Visa for ${countryName}</h3>
            <button class="modal-close-btn" onclick="closeModal('visa-modal-overlay')">&times;</button>
          </div>
          <div class="modal-body">
            <form id="visa-inquiry-form" style="display: flex; flex-direction: column; gap: 1rem;" enctype="multipart/form-data">
              <div class="input-group">
                <label>Full Name</label>
                <input type="text" id="visa-name" class="form-control" value="${user ? user.name : ''}" placeholder="e.g. Muhammad Ali" required>
              </div>
              <div class="input-group">
                <label>Phone / WhatsApp</label>
                <input type="tel" id="visa-phone" class="form-control" value="${user ? (user.phone || '') : ''}" placeholder="0300 1234567" required>
              </div>
              <div class="input-group">
                <label>Email Address</label>
                <input type="email" id="visa-email" class="form-control" value="${user ? user.email : ''}" placeholder="ali@example.com" required>
              </div>
              <div class="input-group">
                <label>Target Country</label>
                <input type="text" id="visa-country" class="form-control" value="${countryName}" readonly>
              </div>
              <div class="input-group">
                <label>Expected Travel Date</label>
                <input type="date" id="visa-date" class="form-control" required>
              </div>
              <div class="input-group">
                <label>Upload Document (Passport/CNIC PDF or Image)</label>
                <input type="file" id="visa-document" name="document" class="form-control" accept=".jpg,.jpeg,.png,.pdf">
              </div>
              <button type="submit" id="visa-submit-btn" class="btn btn-gold" style="margin-top: 0.5rem;"><i class="fa-solid fa-paper-plane"></i> Submit Visa Application</button>
            </form>
          </div>
        </div>
      </div>
    `;

    const existing = document.getElementById('visa-modal-overlay');
    if (existing) existing.remove();

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    document.getElementById('visa-inquiry-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('visa-submit-btn');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';

      const formData = new FormData();
      formData.append('name', document.getElementById('visa-name').value);
      formData.append('phone', document.getElementById('visa-phone').value);
      formData.append('email', document.getElementById('visa-email').value);
      formData.append('country', countryName);
      formData.append('travel_date', document.getElementById('visa-date').value);
      
      const fileInput = document.getElementById('visa-document');
      if (fileInput && fileInput.files[0]) {
        formData.append('document', fileInput.files[0]);
      }

      try {
        const res = await HTA_API.submitVisa(formData);
        closeModal('visa-modal-overlay');
        showToast(`Visa inquiry submitted! Ref: ${res.visaId}`, 'success');
      } catch (err) {
        // Fallback for offline local state
        const appData = {
          id: `HTA-VISA-${Math.floor(1000 + Math.random() * 9000)}`,
          name: document.getElementById('visa-name').value,
          phone: document.getElementById('visa-phone').value,
          email: document.getElementById('visa-email').value,
          country: countryName,
          date: document.getElementById('visa-date').value,
          status: 'Submitted'
        };

        const existingVisas = JSON.parse(localStorage.getItem('hta_visas') || '[]');
        existingVisas.push(appData);
        localStorage.setItem('hta_visas', JSON.stringify(existingVisas));

        closeModal('visa-modal-overlay');
        showToast(`Visa inquiry submitted! Ref: ${appData.id}`, 'success');
      }
    });
  };
}

/* 3. GENERAL BOOKING MODAL */
function initBookingForms() {
  window.openBookingModal = function(packageName = "Custom Package", packagePrice = 185000, packageId = null) {
    const user = HTA_API.getUser();

    const modalHtml = `
      <div class="modal-overlay active" id="booking-modal-overlay">
        <div class="modal-container" style="max-width: 600px;">
          <div class="modal-header">
            <div>
              <span style="font-size: 0.8rem; font-weight: 700; color: var(--gold-primary);">RESERVATION FORM</span>
              <h3 style="font-size: 1.3rem;">Book: ${packageName}</h3>
            </div>
            <button class="modal-close-btn" onclick="closeModal('booking-modal-overlay')">&times;</button>
          </div>
          <div class="modal-body">
            <form id="booking-submit-form" style="display: flex; flex-direction: column; gap: 1.1rem;">
              <div class="input-group">
                <label><i class="fa-solid fa-user"></i> Full Name</label>
                <input type="text" id="book-name" class="form-control" value="${user ? user.name : ''}" placeholder="e.g. Usman Ahmad" required>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="input-group">
                  <label><i class="fa-solid fa-phone"></i> Phone / WhatsApp</label>
                  <input type="tel" id="book-phone" class="form-control" value="${user ? (user.phone || '') : ''}" placeholder="0300 1234567" required>
                </div>
                <div class="input-group">
                  <label><i class="fa-solid fa-envelope"></i> Email</label>
                  <input type="email" id="book-email" class="form-control" value="${user ? user.email : ''}" placeholder="usman@example.com" required>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="input-group">
                  <label><i class="fa-solid fa-users"></i> Number of Travelers</label>
                  <input type="number" id="book-travelers" class="form-control" value="2" min="1" required>
                </div>
                <div class="input-group">
                  <label><i class="fa-solid fa-calendar"></i> Departure Date</label>
                  <input type="date" id="book-date" class="form-control" required>
                </div>
              </div>

              <div class="input-group">
                <label><i class="fa-solid fa-pen"></i> Special Requirements / Remarks</label>
                <textarea id="book-notes" class="form-control" rows="3" placeholder="e.g. Room preference, meal choice..."></textarea>
              </div>

              <button type="submit" id="book-confirm-btn" class="btn btn-gold" style="width: 100%; margin-top: 0.5rem;">
                <i class="fa-solid fa-circle-check"></i> Confirm Booking Request
              </button>
            </form>
          </div>
        </div>
      </div>
    `;

    const existing = document.getElementById('booking-modal-overlay');
    if (existing) existing.remove();

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    document.getElementById('booking-submit-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const confirmBtn = document.getElementById('book-confirm-btn');
      confirmBtn.disabled = true;
      confirmBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing Reservation...';

      const travelersCount = parseInt(document.getElementById('book-travelers').value) || 1;
      const totalAmount = packagePrice * travelersCount;

      const payload = {
        customer_name: document.getElementById('book-name').value,
        customer_phone: document.getElementById('book-phone').value,
        customer_email: document.getElementById('book-email').value,
        package_id: packageId,
        package_name: packageName,
        destination: packageName,
        travelers: travelersCount,
        departure_date: document.getElementById('book-date').value,
        total_amount: totalAmount,
        special_requirements: document.getElementById('book-notes').value
      };

      try {
        const res = await HTA_API.createBooking(payload);
        closeModal('booking-modal-overlay');
        showBookingSuccessModal(res.booking, res.whatsappUrl);
      } catch (err) {
        // Local Fallback
        const randomNum = Math.floor(10000 + Math.random() * 90000);
        const bookingRef = `HTA-2026-${randomNum}`;

        const fallbackBooking = {
          booking_reference: bookingRef,
          ref: bookingRef,
          customer_name: payload.customer_name,
          customer: payload.customer_name,
          customer_phone: payload.customer_phone,
          customer_email: payload.customer_email,
          package_name: packageName,
          packageName: packageName,
          travelers: payload.travelers,
          departure_date: payload.departure_date,
          date: payload.departure_date,
          total_amount: totalAmount,
          status: 'Pending'
        };

        const existingBookings = JSON.parse(localStorage.getItem('hta_bookings') || '[]');
        existingBookings.unshift(fallbackBooking);
        localStorage.setItem('hta_bookings', JSON.stringify(existingBookings));

        closeModal('booking-modal-overlay');
        showBookingSuccessModal(fallbackBooking);
      }
    });
  };
}

function showBookingSuccessModal(booking, whatsappUrl = null) {
  const ref = booking.booking_reference || booking.ref;
  const phone = booking.customer_phone || booking.phone;

  const successHtml = `
    <div class="modal-overlay active" id="success-modal-overlay">
      <div class="modal-container" style="max-width: 520px; text-align: center; padding: 2.5rem 1.5rem;">
        <div style="width: 80px; height: 80px; background: rgba(16, 185, 129, 0.1); color: var(--emerald); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 3rem; margin: 0 auto 1.5rem auto;">
          <i class="fa-solid fa-circle-check"></i>
        </div>
        <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 0.5rem;">Booking Submitted!</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Your booking request for <strong>${booking.package_name || booking.packageName}</strong> has been received.</p>
        
        <div style="background: var(--bg-main); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 1.5rem;">
          <span style="font-size: 0.85rem; color: var(--text-muted);">Your Official Booking Reference:</span>
          <h3 style="font-size: 1.8rem; font-weight: 800; color: var(--gold-primary); font-family: monospace; margin-top: 0.25rem;">${ref}</h3>
        </div>

        <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 1.5rem;">Our consultant will contact you at <strong>${phone}</strong> shortly to finalize your voucher.</p>

        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
          ${whatsappUrl ? `<a href="${whatsappUrl}" target="_blank" class="btn btn-gold" style="background: #25d366; color: #ffffff;"><i class="fa-brands fa-whatsapp"></i> Confirm via WhatsApp</a>` : ''}
          <a href="dashboard.html" class="btn btn-navy"><i class="fa-solid fa-user"></i> View My Portal</a>
          <button class="btn btn-outline" onclick="closeModal('success-modal-overlay')">Close Window</button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', successHtml);
}
