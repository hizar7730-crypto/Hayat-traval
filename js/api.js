/* ==========================================================================
   HAYAT TRAVEL AGENCY — REST API CLIENT
   ========================================================================== */

const HTA_API = {
  getToken() {
    return localStorage.getItem('hta_auth_token');
  },

  setToken(token) {
    localStorage.setItem('hta_auth_token', token);
  },

  removeToken() {
    localStorage.removeItem('hta_auth_token');
    localStorage.removeItem('hta_user');
  },

  getUser() {
    return JSON.parse(localStorage.getItem('hta_user') || 'null');
  },

  async request(endpoint, options = {}) {
    const url = `${HTA_CONFIG.apiBaseUrl}${endpoint}`;
    const token = this.getToken();

    const headers = {
      ...options.headers
    };

    if (!(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, { ...options, headers });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `API Error ${response.status}`);
      }

      return data;
    } catch (err) {
      console.warn(`⚠️ REST API Request Failed (${endpoint}):`, err.message);
      throw err;
    }
  },

  // Auth APIs
  register(userData) {
    return this.request('/auth/register', { method: 'POST', body: JSON.stringify(userData) });
  },

  login(credentials) {
    return this.request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });
  },

  getProfile() {
    return this.request('/auth/profile');
  },

  // Packages & Destinations
  getPackages(category = 'all', search = '') {
    return this.request(`/packages?category=${encodeURIComponent(category)}&search=${encodeURIComponent(search)}`);
  },

  getDestinations() {
    return this.request('/destinations');
  },

  // Bookings
  createBooking(bookingData) {
    return this.request('/bookings', { method: 'POST', body: JSON.stringify(bookingData) });
  },

  getMyBookings() {
    return this.request('/bookings/my-bookings');
  },

  // Visas
  submitVisa(formData) {
    return this.request('/visas', { method: 'POST', body: formData });
  },

  getMyVisas() {
    return this.request('/visas/my-visas');
  },

  // Contact & Reviews
  sendContact(messageData) {
    return this.request('/contact', { method: 'POST', body: JSON.stringify(messageData) });
  },

  getReviews() {
    return this.request('/reviews');
  },

  // Admin APIs
  getAdminMetrics() {
    return this.request('/admin/metrics');
  },

  getAdminBookings() {
    return this.request('/admin/bookings');
  },

  updateBookingStatus(reference, status, payment_status) {
    return this.request(`/admin/bookings/${reference}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, payment_status })
    });
  },

  createPackage(pkgData) {
    return this.request('/packages', { method: 'POST', body: JSON.stringify(pkgData) });
  },

  deletePackage(id) {
    return this.request(`/packages/${id}`, { method: 'DELETE' });
  }
};
