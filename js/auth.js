/* ==========================================================================
   HAYAT TRAVEL AGENCY — AUTHENTICATION & LOGIN SYSTEM
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initAuthHeader();
});

function initAuthHeader() {
  const user = HTA_API.getUser();
  const navActions = document.querySelector('.nav-actions');

  if (navActions) {
    if (user) {
      const profileBtn = document.createElement('div');
      profileBtn.style.display = 'flex';
      profileBtn.style.alignItems = 'center';
      profileBtn.style.gap = '0.5rem';

      profileBtn.innerHTML = `
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--gold-primary);"><i class="fa-solid fa-user-circle"></i> ${user.name.split(' ')[0]}</span>
        <button class="btn btn-sm btn-outline" onclick="logoutUser()"><i class="fa-solid fa-right-from-bracket"></i></button>
      `;

      navActions.appendChild(profileBtn);
    } else {
      const loginBtn = document.createElement('button');
      loginBtn.className = 'btn btn-sm btn-outline';
      loginBtn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Login';
      loginBtn.onclick = openLoginModal;
      navActions.appendChild(loginBtn);
    }
  }
}

function openLoginModal() {
  const modalHtml = `
    <div class="modal-overlay active" id="auth-modal-overlay">
      <div class="modal-container" style="max-width: 440px; padding: 2rem;">
        <div class="modal-header" style="padding: 0 0 1rem 0; margin-bottom: 1.5rem;">
          <h3 id="auth-modal-title" style="font-size: 1.4rem;">Customer Login</h3>
          <button class="modal-close-btn" onclick="closeModal('auth-modal-overlay')">&times;</button>
        </div>
        <div class="modal-body" style="padding: 0;">
          <!-- LOGIN FORM -->
          <form id="auth-login-form" style="display: flex; flex-direction: column; gap: 1rem;">
            <div class="input-group">
              <label>Email Address</label>
              <input type="email" id="auth-login-email" class="form-control" placeholder="ali@example.com" required>
            </div>
            <div class="input-group">
              <label>Password</label>
              <input type="password" id="auth-login-password" class="form-control" placeholder="••••••••" required>
            </div>
            <button type="submit" class="btn btn-gold" style="width: 100%; margin-top: 0.5rem;"><i class="fa-solid fa-lock"></i> Login</button>
            <p style="text-align: center; font-size: 0.85rem; color: var(--text-muted); margin-top: 0.5rem;">
              Don't have an account? <a href="#" onclick="toggleAuthMode('register')" style="color: var(--gold-primary); font-weight: 700;">Register Here</a>
            </p>
          </form>

          <!-- REGISTER FORM (Hidden by default) -->
          <form id="auth-register-form" style="display: none; flex-direction: column; gap: 1rem;">
            <div class="input-group">
              <label>Full Name</label>
              <input type="text" id="auth-reg-name" class="form-control" placeholder="Muhammad Ali" required>
            </div>
            <div class="input-group">
              <label>Phone / WhatsApp</label>
              <input type="tel" id="auth-reg-phone" class="form-control" placeholder="0300 1234567" required>
            </div>
            <div class="input-group">
              <label>Email Address</label>
              <input type="email" id="auth-reg-email" class="form-control" placeholder="ali@example.com" required>
            </div>
            <div class="input-group">
              <label>Password</label>
              <input type="password" id="auth-reg-password" class="form-control" placeholder="••••••••" required>
            </div>
            <button type="submit" class="btn btn-gold" style="width: 100%; margin-top: 0.5rem;"><i class="fa-solid fa-user-plus"></i> Create Account</button>
            <p style="text-align: center; font-size: 0.85rem; color: var(--text-muted); margin-top: 0.5rem;">
              Already have an account? <a href="#" onclick="toggleAuthMode('login')" style="color: var(--gold-primary); font-weight: 700;">Login Here</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  `;

  const existing = document.getElementById('auth-modal-overlay');
  if (existing) existing.remove();

  document.body.insertAdjacentHTML('beforeend', modalHtml);

  // Form Submit Handlers
  document.getElementById('auth-login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('auth-login-email').value;
    const password = document.getElementById('auth-login-password').value;

    try {
      const data = await HTA_API.login({ email, password });
      HTA_API.setToken(data.token);
      localStorage.setItem('hta_user', JSON.stringify(data.user));
      closeModal('auth-modal-overlay');
      showToast(`Welcome back, ${data.user.name}!`, 'success');
      setTimeout(() => window.location.reload(), 800);
    } catch (err) {
      showToast(err.message || 'Login failed', 'error');
    }
  });

  document.getElementById('auth-register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('auth-reg-name').value;
    const phone = document.getElementById('auth-reg-phone').value;
    const email = document.getElementById('auth-reg-email').value;
    const password = document.getElementById('auth-reg-password').value;

    try {
      const data = await HTA_API.register({ name, phone, email, password });
      HTA_API.setToken(data.token);
      localStorage.setItem('hta_user', JSON.stringify(data.user));
      closeModal('auth-modal-overlay');
      showToast(`Account created successfully! Welcome ${name}`, 'success');
      setTimeout(() => window.location.reload(), 800);
    } catch (err) {
      showToast(err.message || 'Registration failed', 'error');
    }
  });
}

function toggleAuthMode(mode) {
  const loginForm = document.getElementById('auth-login-form');
  const regForm = document.getElementById('auth-register-form');
  const title = document.getElementById('auth-modal-title');

  if (mode === 'register') {
    loginForm.style.display = 'none';
    regForm.style.display = 'flex';
    title.textContent = 'Create Customer Account';
  } else {
    loginForm.style.display = 'flex';
    regForm.style.display = 'none';
    title.textContent = 'Customer Login';
  }
}

function logoutUser() {
  HTA_API.removeToken();
  showToast('Logged out successfully', 'info');
  setTimeout(() => window.location.reload(), 600);
}
