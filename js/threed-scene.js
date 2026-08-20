/* -------------------------------------------------------------------------- */
/* 3D INTERACTIVE CARD FLIP HANDLER                                          */
/* -------------------------------------------------------------------------- */
window.flip3DCard = function(btn) {
  const container = btn.closest('.card-3d-flip-container');
  if (container) {
    container.classList.toggle('flipped');
    if (window.play3DSound) window.play3DSound('click');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  init3DCardTiltPhysics();
  init3DCursorLight();
  init3DQuickModeBar();
  init3DSoundEvents();
  create3DHologramModal();

  // Initialize Three.js Canvases based on page elements
  if (typeof THREE !== 'undefined') {
    if (document.getElementById('threed-hero-canvas')) {
      init3DGlobeCanvas('threed-hero-canvas');
    }
    if (document.getElementById('threed-kaaba-canvas')) {
      init3DKaabaCanvas('threed-kaaba-canvas');
    }
    if (document.getElementById('threed-aircraft-canvas')) {
      init3DAircraftCanvas('threed-aircraft-canvas');
    }
    if (document.getElementById('threed-particle-bg')) {
      init3DParticleBackground('threed-particle-bg');
    }
  } else {
    console.warn('Three.js library not detected. Running 3D CSS depth fallback.');
  }
});

/* -------------------------------------------------------------------------- */
/* 1. WEB AUDIO API SYNTHESIZER FOR 3D HAPTIC SOUND FEEDBACK                  */
/* -------------------------------------------------------------------------- */
window.is3DSoundMuted = true; // Default muted for smooth user experience, toggleable in 3D bar

function play3DSound(type) {
  if (window.is3DSoundMuted) return;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'hover') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.05);
      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'click') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.1);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'spotlight') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.linearRampToValueAtTime(1046.50, now + 0.2);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch (e) {
    // Audio Context fallback
  }
}

function init3DSoundEvents() {
  document.addEventListener('mouseover', e => {
    if (e.target.closest('.tilt-card-3d, .btn, .threed-mode-btn')) {
      play3DSound('hover');
    }
  });

  document.addEventListener('click', e => {
    if (e.target.closest('.btn, .threed-mode-btn, .fav-btn')) {
      play3DSound('click');
    }
  });
}

/* -------------------------------------------------------------------------- */
/* 2. 3D CARD TILT PHYSICS ENGINE                                             */
/* -------------------------------------------------------------------------- */
function init3DCardTiltPhysics() {
  const cards = document.querySelectorAll(
    '.package-card, .destination-card, .stat-card, .service-card, .feature-card, ' +
    '.gallery-item, .team-card, .visa-card, .policy-card, .dashboard-card, .tilt-card-3d'
  );

  cards.forEach(card => {
    if (!card.classList.contains('tilt-card-3d')) {
      card.classList.add('tilt-card-3d');
    }

    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -14; // deg max
      const rotateY = ((x - centerX) / centerX) * 14;

      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
      card.style.setProperty('--mouse-x', `${percentX}%`);
      card.style.setProperty('--mouse-y', `${percentY}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
      card.style.setProperty('--mouse-x', `50%`);
      card.style.setProperty('--mouse-y', `50%`);
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 3. CURSOR SPOTLIGHT LIGHT EFFECT                                           */
/* -------------------------------------------------------------------------- */
function init3DCursorLight() {
  if (window.innerWidth <= 768) return; // Disable cursor glow on mobile touch

  const cursorGlow = document.createElement('div');
  cursorGlow.className = 'threed-cursor-light';
  document.body.appendChild(cursorGlow);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    currentX += (mouseX - currentX) * 0.1;
    currentY += (mouseY - currentY) * 0.1;

    cursorGlow.style.left = `${currentX}px`;
    cursorGlow.style.top = `${currentY}px`;

    requestAnimationFrame(animateCursor);
  }
  animateCursor();
}

/* -------------------------------------------------------------------------- */
/* 4. 3D HOLOGRAM SPOTLIGHT MODAL CREATOR                                      */
/* -------------------------------------------------------------------------- */
function create3DHologramModal() {
  if (document.getElementById('threed-hologram-modal')) return;

  const modal = document.createElement('div');
  modal.id = 'threed-hologram-modal';
  modal.className = 'threed-hologram-modal';
  modal.innerHTML = `
    <div class="threed-hologram-header">
      <div class="threed-hologram-title" id="holo-title">
        <i class="fa-solid fa-location-dot"></i> <span>Makkah al-Mukarramah</span>
      </div>
      <button class="threed-hologram-close" onclick="close3DHologramModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="threed-hologram-body" id="holo-desc">
      Sacred heart of Islamic pilgrimage, hosting millions for Umrah & Hajj each year with 5-star luxury Haram-facing accommodations.
    </div>
    <div class="threed-hologram-stats">
      <div class="threed-hologram-stat-item">Flight Time (LHE) <strong id="holo-flight">4h 30m Direct</strong></div>
      <div class="threed-hologram-stat-item">Starting Price <strong id="holo-price">PKR 195,000</strong></div>
      <div class="threed-hologram-stat-item">Visa Type <strong id="holo-visa">E-Visa / Umrah</strong></div>
      <div class="threed-hologram-stat-item">Rating <strong id="holo-rating">⭐ 5.0 / 5.0</strong></div>
    </div>
    <button class="btn btn-gold btn-3d" id="holo-book-btn" style="width: 100%;">
      <i class="fa-solid fa-paper-plane"></i> Book Destination Package
    </button>
  `;
  document.body.appendChild(modal);
}

function open3DHologramModal(dest) {
  const modal = document.getElementById('threed-hologram-modal');
  if (!modal) return;

  document.getElementById('holo-title').innerHTML = `<i class="fa-solid fa-location-dot"></i> <span>${dest.name}</span>`;
  document.getElementById('holo-desc').innerText = dest.desc;
  document.getElementById('holo-flight').innerText = dest.flightTime || 'Direct Flight';
  document.getElementById('holo-price').innerText = dest.price || 'PKR 185,000';
  document.getElementById('holo-visa').innerText = dest.visa || 'E-Visa Available';
  document.getElementById('holo-rating').innerText = `⭐ ${dest.rating || 4.9} / 5.0`;

  const bookBtn = document.getElementById('holo-book-btn');
  bookBtn.onclick = () => {
    close3DHologramModal();
    if (window.openBookingModal) window.openBookingModal(`${dest.name} Tour Package`);
  };

  modal.classList.add('active');
  play3DSound('spotlight');
}

function close3DHologramModal() {
  const modal = document.getElementById('threed-hologram-modal');
  if (modal) modal.classList.remove('active');
}
window.close3DHologramModal = close3DHologramModal;

/* -------------------------------------------------------------------------- */
/* 5. 3D QUICK MODE BAR CONTROLLER                                            */
/* -------------------------------------------------------------------------- */
function init3DQuickModeBar() {
  const modeBar = document.createElement('div');
  modeBar.className = 'threed-mode-bar';
  modeBar.innerHTML = `
    <button class="threed-mode-btn active" id="btn-3d-toggle-spin" title="Toggle 3D Globe Orbit Spin">
      <i class="fa-solid fa-earth-americas"></i>
    </button>
    <button class="threed-mode-btn" id="btn-3d-toggle-sound" title="Toggle 3D Haptic Sound Feedback">
      <i class="fa-solid fa-volume-xmark" id="sound-icon"></i>
    </button>
    <button class="threed-mode-btn" id="btn-3d-toggle-reset" title="Reset 3D Camera & Views">
      <i class="fa-solid fa-cube"></i>
    </button>
  `;
  document.body.appendChild(modeBar);

  const btnSpin = document.getElementById('btn-3d-toggle-spin');
  const btnSound = document.getElementById('btn-3d-toggle-sound');
  const soundIcon = document.getElementById('sound-icon');
  const btnReset = document.getElementById('btn-3d-toggle-reset');

  if (btnSpin) {
    btnSpin.addEventListener('click', () => {
      window.is3DGlobeSpinning = !(window.is3DGlobeSpinning ?? true);
      btnSpin.classList.toggle('active', window.is3DGlobeSpinning);
    });
  }

  if (btnSound) {
    btnSound.addEventListener('click', () => {
      window.is3DSoundMuted = !window.is3DSoundMuted;
      btnSound.classList.toggle('active', !window.is3DSoundMuted);
      if (soundIcon) {
        soundIcon.className = window.is3DSoundMuted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
      }
      if (!window.is3DSoundMuted) play3DSound('click');
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      close3DHologramModal();
      if (window.reset3DViews) window.reset3DViews();
      document.querySelectorAll('.tilt-card-3d').forEach(c => {
        c.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      });
    });
  }
}

/* -------------------------------------------------------------------------- */
/* 6. THREE.JS 3D EARTH GLOBE WITH REALISTIC LANDMASS MAP & RAYCASTING       */
/* -------------------------------------------------------------------------- */
function init3DGlobeCanvas(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const container = canvas.parentElement;
  let width = container.clientWidth || window.innerWidth;
  let height = container.clientHeight || 500;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.z = 230;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Globe Group
  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  // 1. MINIMALIST GLOWING GLASS CRYSTAL SPHERE CORE
  const sphereGeo = new THREE.SphereGeometry(48, 64, 64);
  const sphereMat = new THREE.MeshPhongMaterial({
    color: 0x041f1e,
    emissive: 0x062c2a,
    shininess: 100,
    specular: 0xd4af37,
    transparent: true,
    opacity: 0.38
  });
  const globeMesh = new THREE.Mesh(sphereGeo, sphereMat);
  globeGroup.add(globeMesh);

  // 2. ELEGANT METALLIC GOLD LATITUDE & LONGITUDE GRIDLINES
  const gridGroup = new THREE.Group();
  
  // Latitude Rings
  const latAngles = [-60, -40, -20, 0, 20, 40, 60];
  latAngles.forEach(lat => {
    const rad = 48.5 * Math.cos(lat * Math.PI / 180);
    const y = 48.5 * Math.sin(lat * Math.PI / 180);
    const ringGeo = new THREE.BufferGeometry();
    const points = [];
    const segments = 64;
    for (let j = 0; j <= segments; j++) {
      const theta = (j / segments) * Math.PI * 2;
      points.push(new THREE.Vector3(rad * Math.cos(theta), y, rad * Math.sin(theta)));
    }
    ringGeo.setFromPoints(points);
    const ringMat = new THREE.LineBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: lat === 0 ? 0.75 : 0.45,
      linewidth: lat === 0 ? 2 : 1
    });
    const ringLine = new THREE.Line(ringGeo, ringMat);
    gridGroup.add(ringLine);
  });

  // Longitude Meridian Circles
  for (let lon = 0; lon < 180; lon += 30) {
    const meridianGeo = new THREE.BufferGeometry();
    const points = [];
    const segments = 64;
    const rad = 48.5;
    for (let j = 0; j <= segments; j++) {
      const phi = (j / segments) * Math.PI * 2;
      const x = rad * Math.sin(phi) * Math.cos(lon * Math.PI / 180);
      const y = rad * Math.cos(phi);
      const z = rad * Math.sin(phi) * Math.sin(lon * Math.PI / 180);
      points.push(new THREE.Vector3(x, y, z));
    }
    meridianGeo.setFromPoints(points);
    const meridianMat = new THREE.LineBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.40,
      linewidth: 1
    });
    const meridianLine = new THREE.Line(meridianGeo, meridianMat);
    gridGroup.add(meridianLine);
  }
  globeGroup.add(gridGroup);

  // 3. GOLD & EMERALD CONTINENT DOT PARTICLES
  const dotCount = 1800;
  const dotGeo = new THREE.BufferGeometry();
  const dotPositions = new Float32Array(dotCount * 3);

  let ptr = 0;
  for (let i = 0; i < dotCount; i++) {
    const lat = (Math.random() - 0.5) * 140;
    const lon = (Math.random() - 0.5) * 360;

    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const r = 49.2;

    dotPositions[ptr] = -(r * Math.sin(phi) * Math.cos(theta));
    dotPositions[ptr + 1] = r * Math.cos(phi);
    dotPositions[ptr + 2] = r * Math.sin(phi) * Math.sin(theta);
    ptr += 3;
  }

  dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
  const dotMat = new THREE.PointsMaterial({
    color: 0xd4af37,
    size: 2.2,
    transparent: true,
    opacity: 0.85
  });
  const landmassDots = new THREE.Points(dotGeo, dotMat);
  globeGroup.add(landmassDots);

  // 4. VOLUMETRIC PULSING GOLDEN AURA HALO
  const atmosGeo = new THREE.SphereGeometry(50.8, 32, 32);
  const atmosMat = new THREE.MeshPhongMaterial({
    color: 0xd4af37,
    emissive: 0x0d9488,
    transparent: true,
    opacity: 0.18,
    shininess: 90
  });
  const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
  globeGroup.add(atmosMesh);

  // Lat/Lon Helper function for 3D Pin placement
  function latLonToVector(lat, lon, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  }

  // Travel Destinations Data
  const destinations = [
    { name: 'Makkah al-Mukarramah', lat: 21.3891, lon: 39.8579, color: 0xd4af37, desc: 'Sacred destination for Umrah & Hajj pilgrims with 5-Star Clock Tower accommodations.', flightTime: '4h 30m Direct', price: 'PKR 195,000', visa: 'Saudi E-Visa', rating: 5.0 },
    { name: 'Madinah Munawwarah', lat: 24.5247, lon: 39.5692, color: 0xd4af37, desc: 'City of the Prophet with serene spiritual visits to Masjid an-Nabawi & Rawdah Sharif.', flightTime: '4h 45m Direct', price: 'PKR 210,000', visa: 'Saudi E-Visa', rating: 5.0 },
    { name: 'Lahore (Headquarters)', lat: 31.5204, lon: 74.3587, color: 0x00a8ff, desc: 'Hayat Travel Agency main office hub in Gulberg III, Lahore, Pakistan.', flightTime: 'Origin Hub', price: 'Packages from LHE', visa: 'Domestic Hub', rating: 4.9 },
    { name: 'Dubai, UAE', lat: 25.2048, lon: 55.2708, color: 0x10b981, desc: 'Futuristic metropolis featuring Atlantis The Palm, Desert Safaris & Burj Khalifa.', flightTime: '3h 15m Direct', price: 'PKR 185,000', visa: '30/60 Days E-Visa', rating: 4.9 },
    { name: 'Istanbul, Turkey', lat: 41.0082, lon: 28.9784, color: 0xf43f5e, desc: 'Historic Bosphorus cruises, Hagia Sophia & Cappadocia hot air balloon adventures.', flightTime: '5h 50m Direct', price: 'PKR 295,000', visa: 'Sticker / E-Visa', rating: 4.8 },
    { name: 'London, UK', lat: 51.5074, lon: -0.1278, color: 0x00a8ff, desc: 'Iconic European capital with Big Ben, Oxford Street shopping, and Thames cruises.', flightTime: '8h 20m Direct', price: 'PKR 420,000', visa: 'Standard Visit Visa', rating: 4.9 }
  ];

  const pinMeshes = [];

  // Render 3D Pins & Pulsing Rings
  destinations.forEach(dest => {
    const pos = latLonToVector(dest.lat, dest.lon, 51.5);
    
    // Pin Sphere
    const pinGeo = new THREE.SphereGeometry(2.0, 16, 16);
    const pinMat = new THREE.MeshStandardMaterial({ color: dest.color, emissive: dest.color, emissiveIntensity: 0.8 });
    const pinMesh = new THREE.Mesh(pinGeo, pinMat);
    pinMesh.position.copy(pos);
    pinMesh.userData = dest;
    globeGroup.add(pinMesh);
    pinMeshes.push(pinMesh);

    // Glowing Pulse Ring around Pin
    const pulseGeo = new THREE.RingGeometry(2.4, 4.2, 32);
    const pulseMat = new THREE.MeshBasicMaterial({ color: dest.color, side: THREE.DoubleSide, transparent: true, opacity: 0.75 });
    const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
    pulseMesh.position.copy(pos);
    pulseMesh.lookAt(0, 0, 0);
    globeGroup.add(pulseMesh);
  });

  // Create 3D Curved Laser Flight Route Arcs
  const lahorePos = latLonToVector(31.5204, 74.3587, 51.5);
  destinations.forEach(dest => {
    if (dest.name.includes('Lahore')) return;
    const destPos = latLonToVector(dest.lat, dest.lon, 51.5);
    
    const midPos = new THREE.Vector3().addVectors(lahorePos, destPos).multiplyScalar(0.7);
    midPos.setLength(70);

    const curve = new THREE.QuadraticBezierCurve3(lahorePos, midPos, destPos);
    const points = curve.getPoints(50);
    const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
    const arcMat = new THREE.LineBasicMaterial({ color: 0x00a8ff, transparent: true, opacity: 0.7 });
    const arcLine = new THREE.Line(arcGeo, arcMat);
    globeGroup.add(arcLine);
  });

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambientLight);
  const dirLight1 = new THREE.DirectionalLight(0xd4af37, 1.4);
  dirLight1.position.set(150, 100, 150);
  scene.add(dirLight1);
  const dirLight2 = new THREE.DirectionalLight(0x00a8ff, 1.0);
  dirLight2.position.set(-150, -100, -150);
  scene.add(dirLight2);

  // THREE.JS RAYCASTING FOR PIN CLICK INTERACTION
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  canvas.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(pinMeshes);

    if (intersects.length > 0) {
      const selectedPin = intersects[0].object;
      const destData = selectedPin.userData;
      open3DHologramModal(destData);
    }
  });

  // Mouse Orbit Drag Handling
  let isDragging = false;
  let previousMousePosition = { x: 0, y: 0 };

  canvas.addEventListener('mousedown', e => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('mousemove', e => {
    if (!isDragging) return;
    const deltaX = e.clientX - previousMousePosition.x;
    const deltaY = e.clientY - previousMousePosition.y;

    globeGroup.rotation.y += deltaX * 0.005;
    globeGroup.rotation.x += deltaY * 0.005;

    previousMousePosition = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('mouseup', () => { isDragging = false; });

  // Touch Support
  canvas.addEventListener('touchstart', e => {
    if (e.touches.length === 1) {
      isDragging = true;
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  });

  canvas.addEventListener('touchmove', e => {
    if (!isDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - previousMousePosition.x;
    const deltaY = e.touches[0].clientY - previousMousePosition.y;

    globeGroup.rotation.y += deltaX * 0.005;
    globeGroup.rotation.x += deltaY * 0.005;

    previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  });

  canvas.addEventListener('touchend', () => { isDragging = false; });

  window.is3DGlobeSpinning = true;
  window.reset3DViews = () => {
    globeGroup.rotation.x = 0.2;
    globeGroup.rotation.y = 0;
  };

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);

    if (window.is3DGlobeSpinning && !isDragging) {
      globeGroup.rotation.y += 0.003;
    }

    atmosMesh.rotation.y -= 0.001;

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    width = container.clientWidth || window.innerWidth;
    height = container.clientHeight || 500;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
}

/* -------------------------------------------------------------------------- */
/* 7. THREE.JS 3D SACRED KAABA WITH MINARET BEAMS & CALLIGRAPHY AURA         */
/* -------------------------------------------------------------------------- */
function init3DKaabaCanvas(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const container = canvas.parentElement;
  let width = container.clientWidth || window.innerWidth;
  let height = container.clientHeight || 500;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(0, 35, 175);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const kaabaGroup = new THREE.Group();
  scene.add(kaabaGroup);

  // Kaaba Black Cube Geometry
  const cubeGeo = new THREE.BoxGeometry(46, 56, 46);
  const cubeMat = new THREE.MeshPhongMaterial({
    color: 0x070c18,
    emissive: 0x03060d,
    shininess: 90
  });
  const kaabaMesh = new THREE.Mesh(cubeGeo, cubeMat);
  kaabaGroup.add(kaabaMesh);

  // Gold Kiswah Belt Trim
  const beltGeo = new THREE.BoxGeometry(46.8, 6.5, 46.8);
  const beltMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.95,
    roughness: 0.15,
    emissive: 0x8a6d12
  });
  const beltMesh = new THREE.Mesh(beltGeo, beltMat);
  beltMesh.position.y = 12;
  kaabaGroup.add(beltMesh);

  // 4 Vertical Minaret Laser Beams
  const cornerPositions = [
    { x: 23, z: 23 },
    { x: -23, z: 23 },
    { x: 23, z: -23 },
    { x: -23, z: -23 }
  ];

  cornerPositions.forEach(pos => {
    const beamGeo = new THREE.CylinderGeometry(0.8, 1.5, 120, 16);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.35 });
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    beamMesh.position.set(pos.x, 60, pos.z);
    kaabaGroup.add(beamMesh);
  });

  // Golden Crescent 3D Ring Geometry
  const crescentGroup = new THREE.Group();
  const torusGeo = new THREE.TorusGeometry(58, 1.8, 16, 100, Math.PI * 1.6);
  const torusMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    emissive: 0xb89428,
    metalness: 0.95
  });
  const torusMesh = new THREE.Mesh(torusGeo, torusMat);
  crescentGroup.add(torusMesh);
  crescentGroup.rotation.x = Math.PI / 3;
  kaabaGroup.add(crescentGroup);

  // Golden Particle Dust Swarm
  const particleCount = 300;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    const radius = 60 + Math.random() * 55;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;

    positions[i] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i + 1] = (Math.random() - 0.5) * 90;
    positions[i + 2] = radius * Math.sin(phi) * Math.sin(theta);
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xd4af37,
    size: 2.5,
    transparent: true,
    opacity: 0.85
  });
  const particleSystem = new THREE.Points(particleGeo, particleMat);
  kaabaGroup.add(particleSystem);

  // Lighting
  const ambLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambLight);

  const goldLight = new THREE.PointLight(0xd4af37, 2.2, 220);
  goldLight.position.set(0, 45, 90);
  scene.add(goldLight);

  function animate() {
    requestAnimationFrame(animate);
    kaabaGroup.rotation.y += 0.005;
    particleSystem.rotation.y -= 0.002;
    crescentGroup.rotation.z += 0.004;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    width = container.clientWidth || window.innerWidth;
    height = container.clientHeight || 500;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
}

/* -------------------------------------------------------------------------- */
/* 8. THREE.JS 3D AIRCRAFT & CLOUD SCENE (SERVICES & VISA)                   */
/* -------------------------------------------------------------------------- */
function init3DAircraftCanvas(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const container = canvas.parentElement;
  let width = container.clientWidth || window.innerWidth;
  let height = container.clientHeight || 500;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(0, 10, 140);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const planeGroup = new THREE.Group();
  scene.add(planeGroup);

  // Jet Fuselage
  const bodyGeo = new THREE.ConeGeometry(8.5, 58, 32);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.85, roughness: 0.15 });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.rotation.x = Math.PI / 2;
  planeGroup.add(bodyMesh);

  // Wings
  const wingGeo = new THREE.BoxGeometry(68, 1.6, 20);
  const wingMat = new THREE.MeshStandardMaterial({ color: 0x00a8ff, metalness: 0.7 });
  const wingMesh = new THREE.Mesh(wingGeo, wingMat);
  wingMesh.position.z = -5;
  planeGroup.add(wingMesh);

  // Tail Fin
  const tailGeo = new THREE.BoxGeometry(1.6, 18, 14);
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xd4af37 });
  const tailMesh = new THREE.Mesh(tailGeo, tailMat);
  tailMesh.position.set(0, 9, -22);
  planeGroup.add(tailMesh);

  planeGroup.rotation.y = -Math.PI / 4;
  planeGroup.rotation.x = 0.2;

  // Cloud Particle Field
  const cloudCount = 180;
  const cloudGeo = new THREE.BufferGeometry();
  const cloudPos = new Float32Array(cloudCount * 3);

  for (let i = 0; i < cloudCount * 3; i += 3) {
    cloudPos[i] = (Math.random() - 0.5) * 320;
    cloudPos[i + 1] = (Math.random() - 0.5) * 160;
    cloudPos[i + 2] = (Math.random() - 0.5) * 320;
  }
  cloudGeo.setAttribute('position', new THREE.BufferAttribute(cloudPos, 3));
  const cloudMat = new THREE.PointsMaterial({ color: 0xffffff, size: 4.5, transparent: true, opacity: 0.55 });
  const clouds = new THREE.Points(cloudGeo, cloudMat);
  scene.add(clouds);

  // Lights
  const ambLight = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambLight);
  const dirLight = new THREE.DirectionalLight(0x00a8ff, 1.6);
  dirLight.position.set(50, 80, 50);
  scene.add(dirLight);

  function animate() {
    requestAnimationFrame(animate);
    planeGroup.position.y = Math.sin(Date.now() * 0.002) * 6;
    planeGroup.rotation.z = Math.sin(Date.now() * 0.001) * 0.12;
    clouds.position.z += 0.45;
    if (clouds.position.z > 100) clouds.position.z = -100;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    width = container.clientWidth || window.innerWidth;
    height = container.clientHeight || 500;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
}
