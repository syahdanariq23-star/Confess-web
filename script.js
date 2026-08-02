/* ==========================================================================
   ✨ CONFIG — GANTI SEMUA ISI DI SINI TANPA PERLU MENYENTUH KODE DI BAWAH ✨
   ========================================================================== */
const CONFIG = {

  // ------------------------- KEAMANAN -------------------------
  pin: "1234",                 // PIN untuk masuk (harus 4 digit)

  // ------------------------- HALAMAN PIN -------------------------
  pinTitle: "Masukkan PIN",
  pinSubtitle: "Khusus untuk kamu 🔒",
  pinErrorText: "PIN Salah",

  // ------------------------- HALAMAN UCAPAN -------------------------
  greetingTitle: "Aku ada sesuatu buat kamu ❤️",
  greetingSubtitle: "Baca sampai habis ya, jangan buru-buru 🥺",
  greetingButtonText: "Lanjut →",
  typingSpeedMs: 65,           // kecepatan efek mengetik (ms per huruf)

  // ------------------------- HALAMAN PERTANYAAN -------------------------
  questionTitle: "Maukah kamu menjadi pacarku? ❤️",
  yesButtonText: "❤️ Iya",
  noButtonText: "😒 Tidak",
  // Teks yang muncul & berubah tiap kali tombol "Tidak" dicoba ditekan
  teaseTexts: [
    "eh jangan diklik dong 🥹",
    "yakin nih? 👀",
    "coba lagi deh...",
    "kok gamau sih 😭",
    "sat set klik yang Iya aja",
    "tombolnya nakal ya 😆",
    "udah, klik Iya aja~"
  ],

  // ------------------------- HALAMAN PERAYAAN (setelah klik Iya) -------------------------
  celebrationTitle: "Yeayy! 🎉",
  celebrationSubtitle: "Makasih ya udah mau jadi pacarku 🥰",
  galleryButtonText: "Lihat Kenangan →",

  // ------------------------- GALERI -------------------------
  galleryHeading: "Kenangan Kita",
  // Tambah / kurangi jumlah objek di array ini untuk mengubah jumlah slide
  slides: [
    {
      photo: "assets/images/photo1.jpg",
      title: "Pertama Kali Ketemu",
      description: "Momen yang gak pernah aku lupain."
    },
    {
      photo: "assets/images/photo2.jpg",
      title: "Jalan Bareng",
      description: "Hari yang penuh tawa sama kamu."
    },
    {
      photo: "assets/images/photo3.jpg",
      title: "Momen Spesial",
      description: "Selalu pengen ngulang hari ini."
    }
  ],
  finalGalleryButtonText: "Lanjut →",

  // ------------------------- HALAMAN AKHIR -------------------------
  finalTitle: "Aku Sayang Kamu ❤️",
  finalSubtitle: "Terima kasih sudah menjadi bagian dari hidupku 🥰",

  // ------------------------- MUSIK -------------------------
  musicPlayText: "▶ Putar Musik",
  musicPauseText: "⏸ Musik",

  // ------------------------- EMOJI -------------------------
  // Dipakai untuk floating hearts, konfeti, dan baris emoji di halaman akhir
  emojis: ["❤️", "🥰", "💖", "💕", "✨"],

  // ------------------------- WARNA -------------------------
  // Ubah nilai hex di sini untuk mengganti seluruh skema warna website
  colors: {
    bg1: "#ffe3ec",
    bg2: "#ffd6e8",
    bg3: "#e8d9ff",
    accent: "#ff6f91",
    accentDark: "#e0527a",
    text: "#4a2b3a",
    textSoft: "#7a5568"
  },

  // ------------------------- PERILAKU -------------------------
  loadingDurationMs: 2200,        // lama layar loading
  dodgeMaxAttempts: 8,            // setelah berapa kali coba, tombol Tidak berhenti mengecil
  vibrateOnWrongPin: true,        // getar saat PIN salah (jika didukung device)
  enableParticles: true,          // partikel mengambang di background
  particleCount: 22
};

/* ==========================================================================
   TERAPKAN WARNA DARI CONFIG KE CSS VARIABLES
   ========================================================================== */
(function applyColors() {
  const root = document.documentElement.style;
  root.setProperty('--color-bg-1', CONFIG.colors.bg1);
  root.setProperty('--color-bg-2', CONFIG.colors.bg2);
  root.setProperty('--color-bg-3', CONFIG.colors.bg3);
  root.setProperty('--color-accent', CONFIG.colors.accent);
  root.setProperty('--color-accent-dark', CONFIG.colors.accentDark);
  root.setProperty('--color-text', CONFIG.colors.text);
  root.setProperty('--color-text-soft', CONFIG.colors.textSoft);
})();

/* ==========================================================================
   HELPERS
   ========================================================================== */
const $ = (id) => document.getElementById(id);
const randomEmoji = () => CONFIG.emojis[Math.floor(Math.random() * CONFIG.emojis.length)];
const randomBetween = (min, max) => Math.random() * (max - min) + min;

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  const target = $(id);
  target.classList.add('active');
}

/* Fade transition between two screens */
function transitionTo(fromId, toId, delay = 350) {
  const from = $(fromId);
  from.classList.add('fading-out');
  setTimeout(() => {
    from.classList.remove('active', 'fading-out');
    showScreen(toId);
  }, delay);
}

/* ==========================================================================
   FLOATING PARTICLES (ambient background canvas)
   ========================================================================== */
const canvas = $('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function initParticles() {
  if (!CONFIG.enableParticles) return;
  particles = Array.from({ length: CONFIG.particleCount }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: randomBetween(1.5, 4),
    speedY: randomBetween(0.15, 0.5),
    drift: randomBetween(-0.3, 0.3),
    opacity: randomBetween(0.2, 0.6)
  }));
  animateParticles();
}

function animateParticles() {
  if (!CONFIG.enableParticles) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.y -= p.speedY;
    p.x += p.drift;
    if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 111, 145, ${p.opacity})`;
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}

/* ==========================================================================
   1. LOADING SCREEN
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
  initParticles();
  setTimeout(() => {
    transitionTo('loadingScreen', 'pinScreen');
    buildKeypad();
  }, CONFIG.loadingDurationMs);
});

/* ==========================================================================
   2. PIN SCREEN — keypad iPhone-style
   ========================================================================== */
let enteredPin = '';

function buildKeypad() {
  $('pinTitle').textContent = CONFIG.pinTitle;
  $('pinSubtitle').textContent = CONFIG.pinSubtitle;
  $('pinError').textContent = CONFIG.pinErrorText;

  const layout = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
  const keypad = $('keypad');
  keypad.innerHTML = '';

  layout.forEach((key) => {
    const btn = document.createElement('button');
    if (key === '') {
      btn.className = 'key key-empty';
      btn.disabled = true;
    } else {
      btn.className = 'key';
      btn.textContent = key;
      btn.addEventListener('click', (e) => handleKeyPress(key, e, btn));
    }
    keypad.appendChild(btn);
  });
}

function handleKeyPress(key, event, btn) {
  spawnRipple(btn, event);

  if (key === '⌫') {
    enteredPin = enteredPin.slice(0, -1);
  } else if (enteredPin.length < 4) {
    enteredPin += key;
  }

  updatePinDots();

  if (enteredPin.length === 4) {
    setTimeout(checkPin, 200);
  }
}

function spawnRipple(btn, event) {
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  const rect = btn.getBoundingClientRect();
  const size = rect.width;
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = '0px';
  ripple.style.top = '0px';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 500);
}

function updatePinDots() {
  const dots = document.querySelectorAll('#pinDots .dot');
  dots.forEach((dot, i) => dot.classList.toggle('filled', i < enteredPin.length));
}

function checkPin() {
  if (enteredPin === CONFIG.pin) {
    onPinCorrect();
  } else {
    onPinWrong();
  }
}

function onPinCorrect() {
  $('keypad').classList.add('hide');
  setTimeout(() => {
    transitionTo('pinScreen', 'greetingScreen', 500);
    startGreetingScreen();
  }, 400);
}

function onPinWrong() {
  const dotsWrap = $('pinDots');
  const errorEl = $('pinError');

  dotsWrap.classList.add('shake');
  errorEl.classList.add('show');

  if (CONFIG.vibrateOnWrongPin && navigator.vibrate) {
    navigator.vibrate([80, 40, 80]);
  }

  setTimeout(() => {
    dotsWrap.classList.remove('shake');
    errorEl.classList.remove('show');
    enteredPin = '';
    updatePinDots();
  }, 700);
}

/* ==========================================================================
   3. GREETING SCREEN — typing animation
   ========================================================================== */
function startGreetingScreen() {
  const titleEl = $('greetingTitle');
  const subtitleEl = $('greetingSubtitle');
  const btn = $('greetingNextBtn');

  titleEl.textContent = '';
  subtitleEl.textContent = CONFIG.greetingSubtitle;
  btn.textContent = CONFIG.greetingButtonText;

  typeText(titleEl, CONFIG.greetingTitle, CONFIG.typingSpeedMs);
}

function typeText(el, text, speed) {
  let i = 0;
  el.textContent = '';
  const interval = setInterval(() => {
    el.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      el.style.setProperty('--caret', 'none');
    }
  }, speed);
}

$('greetingNextBtn').addEventListener('click', () => {
  transitionTo('greetingScreen', 'questionScreen');
  startQuestionScreen();
});

/* ==========================================================================
   4. QUESTION SCREEN — the dodging "Tidak" button
   ========================================================================== */
let dodgeAttempts = 0;

function startQuestionScreen() {
  $('questionTitle').textContent = CONFIG.questionTitle;
  $('yesBtn').textContent = CONFIG.yesButtonText;
  $('noBtn').textContent = CONFIG.noButtonText;
  $('teaseText').textContent = '';
  dodgeAttempts = 0;

  const noBtn = $('noBtn');
  noBtn.style.position = 'static';
  noBtn.style.transform = 'none';
  noBtn.style.fontSize = '';
  noBtn.style.padding = '';
  $('yesBtn').style.fontSize = '';
  $('yesBtn').style.padding = '';
}

function dodgeNoButton(evt) {
  const noBtn = $('noBtn');
  const wrap = $('questionScreen');
  const wrapRect = wrap.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  dodgeAttempts = Math.min(dodgeAttempts + 1, CONFIG.dodgeMaxAttempts);

  // Move button to fixed positioning so it can roam the whole screen
  noBtn.style.position = 'fixed';

  const maxX = wrapRect.width - btnRect.width - 24;
  const maxY = wrapRect.height - btnRect.height - 24;
  const newX = randomBetween(16, Math.max(16, maxX));
  const newY = randomBetween(16, Math.max(16, maxY));

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;

  // Shrink "Tidak", grow "Iya" as attempts increase
  const shrinkFactor = 1 - (dodgeAttempts / CONFIG.dodgeMaxAttempts) * 0.5;
  const growFactor = 1 + (dodgeAttempts / CONFIG.dodgeMaxAttempts) * 0.5;

  noBtn.style.fontSize = `${16 * shrinkFactor}px`;
  noBtn.style.padding = `${16 * shrinkFactor}px ${32 * shrinkFactor}px`;

  $('yesBtn').style.fontSize = `${17 * growFactor}px`;
  $('yesBtn').style.padding = `${16 * growFactor}px ${32 * growFactor}px`;

  // Show a cheeky tease message
  const msg = CONFIG.teaseTexts[Math.min(dodgeAttempts - 1, CONFIG.teaseTexts.length - 1)];
  $('teaseText').textContent = msg;
}

// Desktop: dodge on hover proximity via mouseenter; Mobile: dodge on touchstart
$('noBtn').addEventListener('mouseenter', dodgeNoButton);
$('noBtn').addEventListener('touchstart', (e) => { e.preventDefault(); dodgeNoButton(e); }, { passive: false });
$('noBtn').addEventListener('click', (e) => { e.preventDefault(); dodgeNoButton(e); });

$('yesBtn').addEventListener('click', () => {
  playSfx('sfxYes');
  celebrate();
  transitionTo('questionScreen', 'celebrationScreen');
  startCelebrationScreen();
});

/* ==========================================================================
   5. CELEBRATION — confetti, floating hearts, sparkle
   ========================================================================== */
function startCelebrationScreen() {
  $('celebrationTitle').textContent = CONFIG.celebrationTitle;
  $('celebrationSubtitle').textContent = CONFIG.celebrationSubtitle;
  $('galleryNextBtn').textContent = CONFIG.galleryButtonText;
}

$('galleryNextBtn').addEventListener('click', () => {
  transitionTo('celebrationScreen', 'galleryScreen');
  buildGallery();
});

function celebrate() {
  spawnConfetti(70);
  spawnFloatingHearts(18);
}

function spawnConfetti(count) {
  const colors = [CONFIG.colors.accent, CONFIG.colors.accentDark, CONFIG.colors.bg2, CONFIG.colors.bg3, '#ffffff'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    const size = randomBetween(6, 11);
    piece.style.position = 'fixed';
    piece.style.zIndex = 60;
    piece.style.top = '-20px';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * randomBetween(0.5, 1)}px`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.opacity = '0.9';
    piece.style.pointerEvents = 'none';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);

    const duration = randomBetween(2200, 4000);
    const drift = randomBetween(-120, 120);

    piece.animate([
      { transform: `translate(0, 0) rotate(0deg)`, opacity: 0.9 },
      { transform: `translate(${drift}px, 100vh) rotate(${randomBetween(200, 720)}deg)`, opacity: 0 }
    ], { duration, easing: 'cubic-bezier(.25,.46,.45,.94)' });

    setTimeout(() => piece.remove(), duration + 50);
  }
}

function spawnFloatingHearts(count) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.textContent = randomEmoji();
      heart.style.left = `${Math.random() * 100}vw`;
      heart.style.setProperty('--drift', `${randomBetween(-60, 60)}px`);
      heart.style.animationDuration = `${randomBetween(3, 5.5)}s`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 6000);
    }, i * 120);
  }
}

function playSfx(id) {
  const el = $(id);
  if (el) {
    el.currentTime = 0;
    el.play().catch(() => {}); // ignore if asset missing / blocked
  }
}

/* ==========================================================================
   6. GALLERY — polaroid-style cards, auto-built from CONFIG.slides
   ========================================================================== */
function buildGallery() {
  $('galleryHeading').textContent = CONFIG.galleryHeading;
  $('finalNextBtn').textContent = CONFIG.finalGalleryButtonText;

  const track = $('galleryTrack');
  const dotsWrap = $('galleryDots');
  track.innerHTML = '';
  dotsWrap.innerHTML = '';

  CONFIG.slides.forEach((slide, index) => {
    const card = document.createElement('div');
    card.className = 'polaroid';
    card.style.setProperty('--tilt', `${randomBetween(-3, 3)}deg`);
    card.innerHTML = `
      <img src="${slide.photo}" alt="${slide.title}" onerror="this.style.background='linear-gradient(135deg, var(--color-bg-2), var(--color-bg-3))'; this.src='';" />
      <h3>${slide.title}</h3>
      <p>${slide.description}</p>
    `;
    track.appendChild(card);

    const gdot = document.createElement('span');
    gdot.className = 'gdot' + (index === 0 ? ' active' : '');
    dotsWrap.appendChild(gdot);
  });

  // Update active dot on scroll
  track.addEventListener('scroll', () => {
    const cardWidth = track.firstChild ? track.firstChild.getBoundingClientRect().width + 16 : 1;
    const activeIndex = Math.round(track.scrollLeft / cardWidth);
    document.querySelectorAll('.gdot').forEach((d, i) => d.classList.toggle('active', i === activeIndex));
  });
}

$('finalNextBtn').addEventListener('click', () => {
  transitionTo('galleryScreen', 'finalScreen');
  startFinalScreen();
});

/* ==========================================================================
   7. FINAL SCREEN — big message + ambient celebration
   ========================================================================== */
function startFinalScreen() {
  $('finalTitle').textContent = CONFIG.finalTitle;
  $('finalSubtitle').textContent = CONFIG.finalSubtitle;
  $('finalEmojis').textContent = CONFIG.emojis.join(' ');

  spawnConfetti(40);
  spawnFloatingHearts(12);

  // Gentle recurring hearts for ambience
  setInterval(() => {
    if ($('finalScreen').classList.contains('active')) {
      spawnFloatingHearts(2);
    }
  }, 2500);
}

/* ==========================================================================
   8. MUSIC CONTROL
   ========================================================================== */
const musicBtn = $('musicBtn');
const bgMusic = $('bgMusic');
musicBtn.textContent = CONFIG.musicPlayText;

musicBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play().catch(() => {
      // Asset might be missing in this template — fail silently
    });
    musicBtn.textContent = CONFIG.musicPauseText;
    musicBtn.classList.add('playing');
  } else {
    bgMusic.pause();
    musicBtn.textContent = CONFIG.musicPlayText;
    musicBtn.classList.remove('playing');
  }
});
