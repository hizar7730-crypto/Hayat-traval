/* ==========================================================================
   HAYAT TRAVEL AGENCY — ADMIN DASHBOARD (REST API INTEGRATED)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  checkAdminGuard();
  initAdminDashboard();
  initAdminNav();
});

function checkAdminGuard() {
  const user = HTA_API.getUser();
  if (!user || user.role !== 'admin') {
    // Show Admin Login Prompt Modal
    showAdminLoginGuardModal();
  }
}

function showAdminLoginGuardModal() {
  const modalHtml = `
    <div class="modal-overlay active" id="admin-guard-modal" style="z-index: 999999;">
      <div class="modal-container" style="max-width: 440px; padding: 2.5rem 1.5rem; text-align: center;">
        <div style="width: 70px; height: 70px; background: rgba(212, 175, 55, 0.15); color: var(--gold-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.2rem; margin: 0 auto 1.25rem auto;">
          <i class="fa-solid fa-user-lock"></i>
        </div>
        <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 0.5rem;">Admin Authorization Required</h2>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">Please log in with administrator credentials to access management console.</p>

        <form id="admin-login-guard-form" style="display: flex; flex-direction: column; gap: 1rem; text-align: left;">
          <div class="input-group">
            <label>Admin Email</label>
            <input type="email" id="guard-email" class="form-control" value="admin@hayattravel.pk" required>
          </div>
          <div class="input-group">
            <label>Admin Password</label>
            <input type="password" id="guard-password" class="form-control" value="admin123" required>
          </div>
          <button type="submit" class="btn btn-gold" style="width: 100%; margin-top: 0.5rem;"><i class="fa-solid fa-key"></i> Authenticate Admin</button>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHtml);

  document.getElementById('admin-login-guard-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('guard-email').value;
    const password = document.getElementById('guard-password').value;

    try {
      const data = await HTA_API.login({ email, password });
      if (data.user.role !== 'admin') {
        showToast('Access denied. Account is not an administrator.', 'error');
        return;
      }
      HTA_API.setToken(data.token);
      localStorage.setItem('hta_user', JSON.stringify(data.user));
      closeModal('admin-guard-modal');
      showToast('Admin authenticated successfully!', 'success');
      initAdminDashboard();
    } catch (err) {
      showToast(err.message || 'Admin login failed', 'error');
    }
  });
}

function initAdminDashboard() {
  calculateAdminMetrics();
  renderAdminBookingsTable();
  renderAdminVisasTable();
}

function initAdminNav() {
  const navItems = document.querySelectorAll('.admin-nav-item[data-target-tab]');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      navItems.forEach(n => n.classList.remove('active'));
      const activeBtn = e.currentTarget;
      activeBtn.classList.add('active');

      const targetTab = activeBtn.getAttribute('data-target-tab');
      document.querySelectorAll('.admin-tab-content').forEach(section => {
        section.style.display = 'none';
      });

      const activeSection = document.getElementById(targetTab);
      if (activeSection) {
        activeSection.style.display = 'block';
      }
    });
  });
}

/* 1. METRICS CALCULATION */
async function calculateAdminMetrics() {
  try {
    const res = await HTA_API.getAdminMetrics();
    if (res.success && res.stats) {
      const s = res.stats;
      if (document.getElementById('stat-total-bookings')) document.getElementById('stat-total-bookings').textContent = s.totalBookings;
      if (document.getElementById('stat-pending-bookings')) document.getElementById('stat-pending-bookings').textContent = s.pendingBookings;
      if (document.getElementById('stat-confirmed-bookings')) document.getElementById('stat-confirmed-bookings').textContent = s.confirmedBookings;
      if (document.getElementById('stat-total-visas')) document.getElementById('stat-total-visas').textContent = s.totalVisas;
    }
  } catch (err) {
    const bookings = JSON.parse(localStorage.getItem('hta_bookings') || '[]');
    const visas = JSON.parse(localStorage.getItem('hta_visas') || '[]');

    if (document.getElementById('stat-total-bookings')) document.getElementById('stat-total-bookings').textContent = bookings.length;
    if (document.getElementById('stat-pending-bookings')) document.getElementById('stat-pending-bookings').textContent = bookings.filter(b => b.status === 'Pending').length;
    if (document.getElementById('stat-confirmed-bookings')) document.getElementById('stat-confirmed-bookings').textContent = bookings.filter(b => b.status === 'Confirmed').length;
    if (document.getElementById('stat-total-visas')) document.getElementById('stat-total-visas').textContent = visas.length;
  }
}

/* 2. ADMIN BOOKINGS TABLE & STATUS MODIFIER */
async function renderAdminBookingsTable() {
  const tbody = document.getElementById('admin-bookings-tbody');
  if (!tbody) return;

  let bookings = [];

  try {
    const res = await HTA_API.getAdminBookings();
    if (res.success && res.bookings) {
      bookings = res.bookings;
    }
  } catch (err) {
    bookings = JSON.parse(localStorage.getItem('hta_bookings') || '[]');
  }

  if (bookings.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 2rem; color: var(--text-muted);">No bookings recorded yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = bookings.map(b => {
    const ref = b.booking_reference || b.ref;
    const customer = b.customer_name || b.customer;
    const phone = b.customer_phone || b.phone;
    const pkgName = b.package_name || b.packageName;
    const travelers = b.travelers || 1;
    const date = b.departure_date || b.date;
    const status = b.status || 'Pending';

    let statusClass = 'status-pending';
    if (status === 'Confirmed') statusClass = 'status-confirmed';
    if (status === 'Cancelled') statusClass = 'status-cancelled';

    return `
      <tr>
        <td><strong style="font-family: monospace; color: var(--gold-primary);">${ref}</strong></td>
        <td><strong>${customer}</strong><br><small style="color: var(--text-muted);">${phone}</small></td>
        <td>${pkgName}</td>
        <td>${travelers} Persons</td>
        <td>${date}</td>
        <td><span class="status-pill ${statusClass}">${status}</span></td>
        <td>
          <select onchange="updateBookingStatus('${ref}', this.value)" style="padding: 0.25rem 0.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color); font-size: 0.85rem;">
            <option value="Pending" ${status === 'Pending' ? 'selected' : ''}>Pending</option>
            <option value="Confirmed" ${status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
            <option value="Cancelled" ${status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
          </select>
        </td>
        <td>
          <button class="btn btn-sm btn-outline" onclick="deleteBooking('${ref}')" style="color: var(--rose); border-color: var(--rose);"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>
    `;
  }).join('');
}

async function updateBookingStatus(ref, newStatus) {
  try {
    await HTA_API.updateBookingStatus(ref, newStatus);
    calculateAdminMetrics();
    renderAdminBookingsTable();
    showToast(`Status updated to ${newStatus} for ${ref}`, 'success');
  } catch (err) {
    let bookings = JSON.parse(localStorage.getItem('hta_bookings') || '[]');
    const index = bookings.findIndex(b => b.ref === ref || b.booking_reference === ref);
    if (index !== -1) {
      bookings[index].status = newStatus;
      localStorage.setItem('hta_bookings', JSON.stringify(bookings));
      calculateAdminMetrics();
      renderAdminBookingsTable();
      showToast(`Status updated to ${newStatus} for ${ref}`, 'success');
    }
  }
}

function deleteBooking(ref) {
  if (confirm(`Are you sure you want to delete booking ${ref}?`)) {
    let bookings = JSON.parse(localStorage.getItem('hta_bookings') || '[]');
    bookings = bookings.filter(b => b.ref !== ref && b.booking_reference !== ref);
    localStorage.setItem('hta_bookings', JSON.stringify(bookings));
    calculateAdminMetrics();
    renderAdminBookingsTable();
    showToast(`Booking ${ref} deleted`, 'info');
  }
}

/* 3. ADMIN VISA TABLE */
async function renderAdminVisasTable() {
  const tbody = document.getElementById('admin-visas-tbody');
  if (!tbody) return;

  let visas = [];

  try {
    const res = await HTA_API.request('/admin/visas');
    if (res.success && res.visas) visas = res.visas;
  } catch (err) {
    visas = JSON.parse(localStorage.getItem('hta_visas') || '[]');
  }

  if (visas.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-muted);">No visa applications yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = visas.map(v => `
    <tr>
      <td><strong style="font-family: monospace; color: var(--gold-primary);">${v.id}</strong></td>
      <td><strong>${v.applicant_name || v.name}</strong><br><small style="color: var(--text-muted);">${v.phone}</small></td>
      <td>${v.country}</td>
      <td>${v.travel_date || v.date}</td>
      <td><span class="status-pill status-pending">${v.status}</span></td>
    </tr>
  `).join('');
}

/* 4. PACKAGE CRUD FORM MODAL */
function openAddPackageModal() {
  const modalHtml = `
    <div class="modal-overlay active" id="add-pkg-modal">
      <div class="modal-container" style="max-width: 600px;">
        <div class="modal-header">
          <h3><i class="fa-solid fa-plus-circle" style="color: var(--gold-primary);"></i> Add New Travel Package</h3>
          <button class="modal-close-btn" onclick="closeModal('add-pkg-modal')">&times;</button>
        </div>
        <div class="modal-body">
          <form id="add-package-form" style="display: flex; flex-direction: column; gap: 1rem;">
            <div class="input-group">
              <label>Package Title</label>
              <input type="text" id="new-pkg-title" class="form-control" placeholder="e.g. Baku Winter Wonderland" required>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="input-group">
                <label>Destination</label>
                <input type="text" id="new-pkg-dest" class="form-control" placeholder="Azerbaijan" required>
              </div>
              <div class="input-group">
                <label>Category</label>
                <select id="new-pkg-category" class="form-control">
                  <option value="International">International</option>
                  <option value="Family">Family</option>
                  <option value="Honeymoon">Honeymoon</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Umrah">Umrah</option>
                  <option value="Hajj">Hajj</option>
                </select>
              </div>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="input-group">
                <label>Price (PKR)</label>
                <input type="number" id="new-pkg-price" class="form-control" placeholder="185000" required>
              </div>
              <div class="input-group">
                <label>Duration</label>
                <input type="text" id="new-pkg-duration" class="form-control" placeholder="6 Days / 5 Nights" required>
              </div>
            </div>
            <div class="input-group">
              <label>Hotel</label>
              <input type="text" id="new-pkg-hotel" class="form-control" placeholder="4 Star Hotel" required>
            </div>
            <div class="input-group">
              <label>Image URL</label>
              <input type="url" id="new-pkg-image" class="form-control" placeholder="https://images.unsplash.com/..." required>
            </div>
            <button type="submit" class="btn btn-gold" style="margin-top: 0.5rem;"><i class="fa-solid fa-floppy-disk"></i> Save Package</button>
          </form>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHtml);

  document.getElementById('add-package-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const pkgData = {
      title: document.getElementById('new-pkg-title').value,
      destination: document.getElementById('new-pkg-dest').value,
      category: document.getElementById('new-pkg-category').value,
      price: parseFloat(document.getElementById('new-pkg-price').value),
      duration: document.getElementById('new-pkg-duration').value,
      hotel: document.getElementById('new-pkg-hotel').value,
      image: document.getElementById('new-pkg-image').value
    };

    try {
      await HTA_API.createPackage(pkgData);
      closeModal('add-pkg-modal');
      showToast(`Package "${pkgData.title}" created successfully!`, 'success');
      renderPackages('all');
    } catch (err) {
      showToast(err.message || 'Failed to create package', 'error');
    }
  });
}
