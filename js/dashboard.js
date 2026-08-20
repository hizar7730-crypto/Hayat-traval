/* ==========================================================================
   HAYAT TRAVEL AGENCY — CUSTOMER DASHBOARD (REST API INTEGRATED)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  renderCustomerBookings();
  renderCustomerVisas();
  renderCustomerFavorites();
});

async function renderCustomerBookings() {
  const container = document.getElementById('user-bookings-list');
  if (!container) return;

  let bookings = [];

  try {
    const res = await HTA_API.getMyBookings();
    if (res.success && res.bookings) {
      bookings = res.bookings;
    }
  } catch (err) {
    bookings = JSON.parse(localStorage.getItem('hta_bookings') || '[]');
  }

  if (bookings.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem; background: var(--bg-card); border-radius: var(--radius-md); border: 1px solid var(--border-color);">
        <i class="fa-solid fa-plane-departure" style="font-size: 3rem; color: var(--gold-primary); margin-bottom: 1rem;"></i>
        <h3>No Active Bookings</h3>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Explore our holiday packages and book your next journey.</p>
        <a href="packages.html" class="btn btn-gold">Explore Packages</a>
      </div>
    `;
    return;
  }

  const currentCurr = localStorage.getItem('hta_currency') || 'PKR';
  const currObj = currencyRates[currentCurr] || currencyRates.PKR;

  container.innerHTML = bookings.map(b => {
    const ref = b.booking_reference || b.ref;
    const name = b.package_name || b.packageName;
    const customer = b.customer_name || b.customer;
    const date = b.departure_date || b.date;
    const travelers = b.travelers || 1;
    const status = b.status || 'Pending';
    const amount = b.total_amount || b.amount || 185000;
    const convertedAmount = Math.round(amount * currObj.rate);

    let statusClass = 'status-pending';
    if (status === 'Confirmed') statusClass = 'status-confirmed';
    if (status === 'Cancelled') statusClass = 'status-cancelled';

    return `
      <div style="background: var(--bg-card); border-radius: var(--radius-md); border: 1px solid var(--border-color); padding: 1.5rem; margin-bottom: 1rem; box-shadow: var(--shadow-sm); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
        <div>
          <span style="font-size: 0.8rem; font-family: monospace; color: var(--gold-primary); font-weight: 700;">REF: ${ref}</span>
          <h3 style="font-size: 1.25rem; margin: 0.2rem 0;">${name}</h3>
          <div style="font-size: 0.85rem; color: var(--text-muted); display: flex; gap: 1rem; flex-wrap: wrap;">
            <span><i class="fa-solid fa-user"></i> ${customer} (${travelers} Travelers)</span>
            <span><i class="fa-solid fa-calendar"></i> Date: ${date}</span>
            <span><i class="fa-solid fa-money-bill"></i> Total: <strong>${currObj.symbol}${convertedAmount.toLocaleString()}</strong></span>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 1rem;">
          <span class="status-pill ${statusClass}">${status}</span>
          <button class="btn btn-sm btn-outline" onclick="showBookingReceipt('${ref}')"><i class="fa-solid fa-receipt"></i> Voucher</button>
        </div>
      </div>
    `;
  }).join('');
}

async function renderCustomerVisas() {
  const container = document.getElementById('user-visas-list');
  if (!container) return;

  let visas = [];

  try {
    const res = await HTA_API.getMyVisas();
    if (res.success && res.visas) {
      visas = res.visas;
    }
  } catch (err) {
    visas = JSON.parse(localStorage.getItem('hta_visas') || '[]');
  }

  if (visas.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted);">No visa applications submitted yet.</p>`;
    return;
  }

  container.innerHTML = visas.map(v => `
    <div style="background: var(--bg-card); border-radius: var(--radius-sm); border: 1px solid var(--border-color); padding: 1rem; margin-bottom: 0.75rem; display: flex; align-items: center; justify-content: space-between;">
      <div>
        <strong style="color: var(--navy-primary);">${v.country} Visa</strong> (${v.applicant_name || v.name})
        <div style="font-size: 0.8rem; color: var(--text-muted);">Travel Date: ${v.travel_date || v.date}</div>
      </div>
      <span class="status-pill status-pending">${v.status}</span>
    </div>
  `).join('');
}

function renderCustomerFavorites() {
  const container = document.getElementById('user-favorites-list');
  if (!container) return;

  const favs = JSON.parse(localStorage.getItem('hta_favorites') || '[]');

  if (favs.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted);">No saved destinations yet. Click the heart icon on any card to save it!</p>`;
    return;
  }

  container.innerHTML = favs.map(f => `
    <div style="display: inline-flex; align-items: center; gap: 0.5rem; background: var(--bg-card); border: 1px solid var(--border-color); padding: 0.5rem 1rem; border-radius: var(--radius-full); margin-right: 0.5rem; margin-bottom: 0.5rem;">
      <i class="fa-solid fa-heart" style="color: var(--rose);"></i> ${f}
    </div>
  `).join('');
}

async function showBookingReceipt(ref) {
  let booking = null;

  try {
    const res = await fetch(`${HTA_CONFIG.apiBaseUrl}/bookings/${ref}`);
    const data = await res.json();
    if (data.success && data.booking) booking = data.booking;
  } catch (err) {
    const local = JSON.parse(localStorage.getItem('hta_bookings') || '[]');
    booking = local.find(i => i.ref === ref || i.booking_reference === ref);
  }

  if (!booking) return;

  const modalHtml = `
    <div class="modal-overlay active" id="receipt-modal">
      <div class="modal-container" style="max-width: 550px; padding: 2rem;">
        <div style="text-align: center; border-bottom: 2px dashed var(--border-color); padding-bottom: 1.5rem; margin-bottom: 1.5rem;">
          <h2 style="color: var(--navy-primary); font-weight: 800;">HAYAT TRAVEL AGENCY</h2>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Official Booking Voucher & Confirmation Receipt</p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.8rem; font-size: 0.95rem;">
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Reference Code:</span>
            <strong style="font-family: monospace; color: var(--gold-primary);">${booking.booking_reference || booking.ref}</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Passenger Name:</span>
            <strong>${booking.customer_name || booking.customer}</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Package / Tour:</span>
            <strong>${booking.package_name || booking.packageName}</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Travelers:</span>
            <strong>${booking.travelers} Persons</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Departure Date:</span>
            <strong>${booking.departure_date || booking.date}</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Status:</span>
            <strong style="color: var(--emerald);">${booking.status}</strong>
          </div>
        </div>

        <div style="margin-top: 2rem; display: flex; gap: 1rem;">
          <button class="btn btn-outline" style="flex: 1;" onclick="closeModal('receipt-modal')">Close</button>
          <button class="btn btn-gold" style="flex: 1;" onclick="window.print()"><i class="fa-solid fa-print"></i> Print Voucher</button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHtml);
}
