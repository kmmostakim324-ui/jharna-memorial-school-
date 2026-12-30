document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'customGalleryImagesV1';
  const IDB_NAME = 'CustomGalleryDB_V1';
  const IDB_STORE = 'images';
  const SOUND_KEY = 'soundEnabledV1';
  const LOCK_KEY = 'galleryActionsLockedV1';
  const GMAIL_STORAGE_KEY = 'gmailReceiverEmailV1';
  const FORMSPREE_STORAGE_KEY = 'formspreeEndpointV1';
  const LANG_STORAGE_KEY = 'langModeV1';
  // কোডের ভেতরে যেকোনো সময় এখানকার জিমেইল ও Formspree Endpoint বদলে নিতে পারেন
  const DEFAULT_GMAIL_RECEIVER_EMAIL = 'jmkg77ramkhana@gmail.com';
  const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/mzegyllj';
  const AUTH_PASSWORDS = [
    'Mostafizur_112'
    // প্রয়োজনে কমা দিয়ে আনলিমিটেড পাসওয়ার্ড যোগ করুন
  ];

  const I18N = {
    bn: {
      wrongPass: 'সঠিক পাসওয়ার্ড দিন',
      unlocked: 'Password unlock successful',
      enterMsg: 'মেসেজ লিখুন',
      missingEndpoint: 'Formspree ID বসান',
      sent: 'Message sent to Gmail!',
      failed: 'Send failed',
      bigImg: 'ছবির সাইজ বড়; ছোট ছবি নিন',
      sending: 'Sending...',
      sendBtn: 'Send Message',
      callPreview: (phone) => `Call: ${phone} (APK/Chrome-এ ডায়াল হবে)`
    },
    en: {
      wrongPass: 'Enter valid password',
      unlocked: 'Password unlock successful',
      enterMsg: 'Write a message',
      missingEndpoint: 'Add Formspree ID',
      sent: 'Message sent to Gmail!',
      failed: 'Send failed',
      bigImg: 'Image is too large; choose a smaller one',
      sending: 'Sending...',
      sendBtn: 'Send Message',
      callPreview: (phone) => `Call: ${phone} (Dials in APK/Chrome)`
    }
  };

  let currentLang = (() => {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'bn';
    } catch {
      return 'bn';
    }
  })();

  function t(key, arg) {
    const dict = I18N[currentLang] || I18N.bn;
    const val = dict[key] !== undefined ? dict[key] : I18N.bn[key];
    return typeof val === 'function' ? val(arg) : (val ?? key);
  }

  function applyDomTranslations() {
    document.documentElement.setAttribute('lang', currentLang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const dict = I18N[currentLang];
      if (key && dict && typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const dict = I18N[currentLang];
      if (key && dict && typeof dict[key] === 'string') {
        el.setAttribute('placeholder', dict[key]);
      }
    });
    const langBtn = document.getElementById('langToggleBtn') || document.querySelector('[data-lang-toggle]');
    if (langBtn) {
      langBtn.textContent = currentLang === 'bn' ? 'EN' : 'BN';
      langBtn.setAttribute('aria-label', currentLang === 'bn' ? 'Switch to English' : 'বাংলায় বদলান');
    }
  }

  window.setAppLanguage = (lang) => {
    currentLang = lang === 'en' ? 'en' : 'bn';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch {
      // Ignore storage errors
    }
    applyDomTranslations();
    return currentLang;
  };

  window.toggleAppLanguage = () => window.setAppLanguage(currentLang === 'bn' ? 'en' : 'bn');
  window.getAppLanguage = () => currentLang;

  try {
    localStorage.removeItem(GMAIL_STORAGE_KEY);
    localStorage.removeItem(FORMSPREE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }

  function getGmailReceiverEmail() {
    try {
      const saved = (localStorage.getItem(GMAIL_STORAGE_KEY) || '').trim();
      return saved || DEFAULT_GMAIL_RECEIVER_EMAIL;
    } catch {
      return DEFAULT_GMAIL_RECEIVER_EMAIL;
    }
  }

  function getFormspreeEndpoint() {
    try {
      const saved = (localStorage.getItem(FORMSPREE_STORAGE_KEY) || '').trim();
      return saved || DEFAULT_FORMSPREE_ENDPOINT;
    } catch {
      return DEFAULT_FORMSPREE_ENDPOINT;
    }
  }

  window.setGmailReceiverEmail = (email) => {
    const clean = (email || '').trim();
    if (!clean) return false;
    try {
      localStorage.setItem(GMAIL_STORAGE_KEY, clean);
      return true;
    } catch {
      return false;
    }
  };

  window.resetGmailReceiverEmail = () => {
    try {
      localStorage.removeItem(GMAIL_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  window.setFormspreeEndpoint = (url) => {
    const clean = (url || '').trim();
    if (!clean) return false;
    try {
      localStorage.setItem(FORMSPREE_STORAGE_KEY, clean);
      return true;
    } catch {
      return false;
    }
  };

  function createProjectPlaceholder(num, category) {
    const palette = {
      campus: ['#1877F2', '#0d47a1'],
      events: ['#7b1fa2', '#4a148c'],
      classes: ['#00897b', '#004d40']
    };
    const [c1, c2] = palette[category] || ['#263238', '#111827'];
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="${c2}"/>
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill="url(#g)"/>
        <g transform="translate(220, 220)" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
          <rect x="18" y="18" width="124" height="124" rx="14"/>
          <circle cx="56" cy="58" r="10" fill="rgba(255,255,255,0.65)" stroke="none"/>
          <path d="M24 126l34-34 22 22 28-36 34 48"/>
          <path d="M62 12l24 38-20 18 28 38-18 20"/>
        </g>
      </svg>
    `.trim();
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const projects = Array.from({ length: 20 }, (_, i) => {
    const num = i + 1;
    let category = 'campus';
    if (num % 3 === 0) category = 'classes';
    else if (num % 2 === 0) category = 'events';
    return {
      num,
      key: `project${num}`,
      title: `Project ${num}`,
      defaultSrc: `project${num}.jpg`,
      fallbackSrc: createProjectPlaceholder(num, category),
      category
    };
  });

  const fallbackCache = new Map(projects.map(p => [p.key, p.fallbackSrc]));
  const memoryImageCache = {};
  let idbPromise = null;

  function openGalleryDB() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve) => {
      try {
        if (!('indexedDB' in window)) return resolve(null);
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return idbPromise;
  }

  async function idbGetAllImages() {
    const db = await openGalleryDB();
    if (!db) return {};
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const store = tx.objectStore(IDB_STORE);
        const map = {};
        const req = store.openCursor();
        req.onsuccess = () => {
          const cursor = req.result;
          if (cursor) {
            map[cursor.key] = cursor.value;
            cursor.continue();
          } else {
            resolve(map);
          }
        };
        req.onerror = () => resolve({});
      } catch {
        resolve({});
      }
    });
  }

  async function idbSetImage(key, dataUrl) {
    const db = await openGalleryDB();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        const store = tx.objectStore(IDB_STORE);
        const req = store.put(dataUrl, key);
        req.onsuccess = () => resolve(true);
        req.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  async function idbDeleteImage(key) {
    const db = await openGalleryDB();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        const store = tx.objectStore(IDB_STORE);
        const req = store.delete(key);
        req.onsuccess = () => resolve(true);
        req.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  const soundBtn = document.getElementById('soundBtn');
  const modeBtn = document.getElementById('modeBtn');
  const themeMenu = document.getElementById('themeMenu');
  const themeOptions = document.querySelectorAll('.theme-option[data-theme]');
  const refreshBtn = document.getElementById('refreshBtn');

  const bottomItems = document.querySelectorAll('.bottom-item');
  const tabContents = document.querySelectorAll('.tab-content');

  const galleryGrid = document.getElementById('galleryGrid');
  const filterPills = document.querySelectorAll('.filter-pill');
  const imagePickerInput = document.getElementById('imagePickerInput');

  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxBody = document.querySelector('.lightbox-body');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxDelBtn = document.getElementById('lightboxDelBtn');
  const lightboxLockBtn = document.getElementById('lightboxLockBtn');
  const lightboxChangeBtn = document.getElementById('lightboxChangeBtn');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const delPassBar = document.getElementById('delPassBar');
  const delPassInput = document.getElementById('delPassInput');
  const delPassToggle = document.getElementById('delPassToggle');
  const delPassConfirm = document.getElementById('delPassConfirm');
  const delPassClose = document.getElementById('delPassClose');

  const homeNavItems = document.querySelectorAll('.nav-container .nav-item');
  const openFormBtn = document.getElementById('openFormBtn');
  const closeFormBtn = document.getElementById('closeFormBtn');
  const popupOverlay = document.getElementById('popupOverlay');
  const popupCallBtn = document.getElementById('popupCallBtn');
  const popupMapBtn = document.getElementById('popupMapBtn');
  const contactForm = document.getElementById('contactForm');

  let activeFilter = 'all';
  let pendingImageKey = null;
  let currentLightboxKey = null;
  let actionsLocked = localStorage.getItem(LOCK_KEY) !== 'false';
  let pendingAction = 'delete';
  let soundEnabled = localStorage.getItem(SOUND_KEY) !== 'false';
  let lastSoundToggleTime = 0;
  let audioCtx = null;
  let audioUnlocked = false;
  let lastSoundTime = 0;
  let toastEl = null;
  let toastTimer = null;

  function applyToastPlacement(el) {
    if (!el) return;
    const props = {
      position: 'fixed',
      left: '50%',
      bottom: '76px',
      top: 'auto',
      transform: 'translateX(-50%)',
      padding: '4px 11px',
      'font-size': '11px',
      'line-height': '1.2',
      'border-radius': '999px',
      'max-width': '76vw',
      width: 'max-content',
      'white-space': 'nowrap',
      'pointer-events': 'none',
      'z-index': '99999'
    };
    Object.entries(props).forEach(([k, v]) => el.style.setProperty(k, v, 'important'));
  }

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'app-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    applyToastPlacement(toastEl);
    toastEl.classList.add('show');
    requestAnimationFrame(() => applyToastPlacement(toastEl));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl?.classList.remove('show');
    }, 2400);
  }

  function ensureAudioContext() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      if (!audioCtx) {
        audioCtx = new AudioContextClass({ latencyHint: 'interactive' });
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch {
      return null;
    }
  }

  function unlockAudioInstant() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => { audioUnlocked = true; }).catch(() => {});
    } else {
      audioUnlocked = true;
    }
    if (!audioUnlocked) {
      try {
        const buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.connect(ctx.destination);
        src.start(0);
        audioUnlocked = true;
      } catch {
        // Ignore unlock errors
      }
    }
  }

  function playToneAt(ctx, freq, delaySec, durationSec, peakGain = 0.28) {
    try {
      const now = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(peakGain, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + durationSec);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  function playClickSound(freq = 560, duration = 0.05, ignoreThrottle = false) {
    if (!soundEnabled) return;
    const nowMs = performance.now();
    if (!ignoreThrottle && nowMs - lastSoundTime < 80) return;
    lastSoundTime = nowMs;

    const ctx = ensureAudioContext();
    if (!ctx) return;

    const triggerTone = () => playToneAt(ctx, freq, 0, duration, 0.28);

    if (ctx.state === 'suspended') {
      ctx.resume().then(triggerTone).catch(() => {});
    } else {
      triggerTone();
    }
  }

  function playImagePickedSound() {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const triggerChime = () => {
      playToneAt(ctx, 740, 0, 0.06, 0.26);
      playToneAt(ctx, 980, 0.07, 0.09, 0.28);
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(triggerChime).catch(() => {});
    } else {
      triggerChime();
    }
  }

  function playUnlockSound() {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const triggerUnlock = () => {
      playToneAt(ctx, 660, 0, 0.06, 0.26);
      playToneAt(ctx, 1046, 0.075, 0.11, 0.28);
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(triggerUnlock).catch(() => {});
    } else {
      triggerUnlock();
    }
  }

  ensureAudioContext();
  document.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  document.addEventListener('touchstart', unlockAudioInstant, { passive: true });
  window.addEventListener('focus', () => {
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  });

  function applySoundState(enabled) {
    soundEnabled = enabled;
    localStorage.setItem(SOUND_KEY, String(enabled));
    const icon = soundBtn?.querySelector('i');
    if (icon) {
      icon.className = enabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
    }
    soundBtn?.classList.toggle('muted', !enabled);
  }

  function applyLockState(locked) {
    actionsLocked = locked;
    localStorage.setItem(LOCK_KEY, String(locked));
    const icon = lightboxLockBtn?.querySelector('i');
    if (icon) {
      icon.className = locked ? 'fas fa-lock' : 'fas fa-unlock';
    }
    lightboxLockBtn?.classList.toggle('unlocked', !locked);
  }

  function isValidPassword(value) {
    return AUTH_PASSWORDS.includes(value);
  }

  function getFilteredProjects() {
    return activeFilter === 'all'
      ? projects
      : projects.filter(p => p.category === activeFilter);
  }

  function loadSavedImages() {
    let parsed = {};
    try {
      parsed = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      parsed = {};
    }
    return Object.assign({}, parsed, memoryImageCache);
  }

  function saveImage(key, dataUrl) {
    memoryImageCache[key] = dataUrl;
    idbSetImage(key, dataUrl);

    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      raw[key] = dataUrl;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(raw));
    } catch {
      // localStorage ভরে গেলেও IndexedDB ও memoryImageCache-এ ছবি ১–২০ পর্যন্ত ঠিকই থাকবে
      try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
        delete raw[key];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(raw));
      } catch {
        // Ignore
      }
    }
  }

  function deleteImage(key) {
    delete memoryImageCache[key];
    idbDeleteImage(key);

    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      if (key in raw) {
        delete raw[key];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(raw));
      }
    } catch {
      // Ignore storage errors
    }
  }

  function compressImageFile(file, maxDim = 1000, quality = 0.78) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onerror = () => resolve(null);
      reader.onload = () => {
        const originalDataUrl = String(reader.result || '');
        const img = new Image();
        img.onerror = () => resolve(originalDataUrl || null);
        img.onload = () => {
          try {
            let { width, height } = img;
            if (width > maxDim || height > maxDim) {
              if (width >= height) {
                height = Math.round((height * maxDim) / width);
                width = maxDim;
              } else {
                width = Math.round((width * maxDim) / height);
                height = maxDim;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, width);
            canvas.height = Math.max(1, height);
            const ctx = canvas.getContext('2d');
            if (!ctx) return resolve(originalDataUrl);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const compressed = canvas.toDataURL('image/jpeg', quality);
            resolve(compressed || originalDataUrl);
          } catch {
            resolve(originalDataUrl);
          }
        };
        img.src = originalDataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  function hideDelPassBar() {
    delPassBar?.classList.remove('show');
    delPassBar?.setAttribute('aria-hidden', 'true');
    if (delPassInput) {
      delPassInput.value = '';
      delPassInput.type = 'password';
    }
    const icon = delPassToggle?.querySelector('i');
    if (icon) icon.className = 'fas fa-eye';
  }

  function showDelPassBar(action) {
    pendingAction = action;
    delPassBar?.classList.add('show');
    delPassBar?.setAttribute('aria-hidden', 'false');
    delPassInput?.focus();
  }

  function performDeleteCurrent() {
    if (!currentLightboxKey) return;
    playClickSound(360, 0.07);
    const item = projects.find(p => p.key === currentLightboxKey);
    deleteImage(currentLightboxKey);
    renderGallery();
    hideDelPassBar();
    if (item) {
      setLightboxImageInstant(item, loadSavedImages());
    }
  }

  function renderGallery() {
    const grid = galleryGrid || document.getElementById('galleryGrid');
    if (!grid) return;
    const saved = loadSavedImages();
    const list = getFilteredProjects();

    grid.innerHTML = list.map(item => {
      const src = saved[item.key] || fallbackCache.get(item.key) || item.defaultSrc;
      return `
        <div class="gallery-item" data-category="${item.category}" data-key="${item.key}">
          <img src="${src}" alt="${item.title}" data-fallback="${item.fallbackSrc}">
          <div class="gallery-overlay"><span>${item.title}</span></div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('img').forEach(img => {
      img.addEventListener('error', () => {
        const fb = img.dataset.fallback;
        if (fb && img.src !== fb) {
          img.src = fb;
        }
      }, { once: true });
    });
  }

  window.__renderGalleryFallback = renderGallery;

  function resolveTabElement(targetId, btn) {
    if (targetId) {
      const byId = document.getElementById(targetId);
      if (byId) return byId;
    }
    const labelText = (btn?.textContent || '').toLowerCase();
    const isGalleryBtn = (targetId || '').toLowerCase().includes('gallery') || labelText.includes('gallery');
    if (isGalleryBtn) {
      return (
        document.getElementById('galleryTab') ||
        document.getElementById('myGalleryTab') ||
        document.getElementById('gallery') ||
        Array.from(tabContents).find(tab => tab.querySelector('#galleryGrid') || /gallery/i.test(tab.id)) ||
        null
      );
    }
    return null;
  }

  function activateTab(btn) {
    const targetId = btn?.dataset?.tab;
    const targetTab = resolveTabElement(targetId, btn);

    bottomItems.forEach(item => item.classList.remove('active'));
    btn?.classList.add('active');

    if (targetTab) {
      tabContents.forEach(tab => {
        tab.classList.toggle('active', tab === targetTab);
      });
      if (targetTab.querySelector('#galleryGrid') || targetTab.id === 'galleryTab' || targetTab.id === 'galleryGrid') {
        renderGallery();
      }
    } else if (targetId) {
      tabContents.forEach(tab => {
        tab.classList.toggle('active', tab.id === targetId);
      });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setLightboxImageInstant(item, saved) {
    const fb = fallbackCache.get(item.key) || item.fallbackSrc;
    const targetSrc = saved[item.key] || fb;
    lightboxImg.onerror = () => {
      lightboxImg.onerror = null;
      lightboxImg.src = fb;
    };
    lightboxImg.style.opacity = '1';
    requestAnimationFrame(() => {
      lightboxImg.src = targetSrc;
    });
  }

  function openLightbox(key) {
    const item = projects.find(p => p.key === key);
    if (!item) return;
    const saved = loadSavedImages();
    currentLightboxKey = key;
    hideDelPassBar();
    applyLockState(actionsLocked);
    lightboxTitle.textContent = item.title;
    lightboxImg.alt = item.title;
    setLightboxImageInstant(item, saved);
    lightboxOverlay.classList.add('show');
    lightboxOverlay.setAttribute('aria-hidden', 'false');
  }

  function stepLightbox(direction) {
    const list = getFilteredProjects();
    if (!list.length || !currentLightboxKey) return;
    const currentIndex = list.findIndex(p => p.key === currentLightboxKey);
    const baseIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextIndex = (baseIndex + direction + list.length) % list.length;
    playClickSound(640, 0.04);
    openLightbox(list[nextIndex].key);
  }

  function closeLightbox() {
    hideDelPassBar();
    applyLockState(true);
    lightboxOverlay.classList.remove('show');
    lightboxOverlay.setAttribute('aria-hidden', 'true');
    currentLightboxKey = null;
  }

  function triggerImagePicker(key) {
    if (!key) return;
    playClickSound(520, 0.05);
    pendingImageKey = key;
    imagePickerInput.value = '';
    imagePickerInput.click();
  }

  function triggerChangeForCurrentLightbox() {
    if (!currentLightboxKey) return;
    if (actionsLocked) {
      playClickSound(460, 0.06, true);
      showDelPassBar('change');
      return;
    }
    triggerImagePicker(currentLightboxKey);
  }

  function applyTheme(mode) {
    const icon = modeBtn?.querySelector('i');
    if (mode === 'dark') {
      document.body.classList.add('dark-mode');
      if (icon) icon.className = 'fas fa-sun';
    } else {
      document.body.classList.remove('dark-mode');
      if (icon) icon.className = 'fas fa-moon';
    }
    themeOptions.forEach(opt => {
      opt.classList.toggle('active-selection', opt.dataset.theme === mode);
    });
    localStorage.setItem('themeMode', mode);
  }

  applyDomTranslations();
  applySoundState(soundEnabled);
  applyLockState(actionsLocked);
  applyTheme(localStorage.getItem('themeMode') || 'light');
  renderGallery();

  idbGetAllImages().then((dbImages) => {
    let changed = false;
    Object.entries(dbImages).forEach(([key, dataUrl]) => {
      if (dataUrl && !memoryImageCache[key]) {
        memoryImageCache[key] = dataUrl;
        changed = true;
      }
    });
    if (changed) {
      renderGallery();
      if (currentLightboxKey && memoryImageCache[currentLightboxKey]) {
        const item = projects.find(p => p.key === currentLightboxKey);
        if (item) setLightboxImageInstant(item, loadSavedImages());
      }
    }
  });

  document.addEventListener('click', (e) => {
    const langBtn = e.target.closest('#langToggleBtn, [data-lang-toggle]');
    if (langBtn) {
      e.preventDefault();
      unlockAudioInstant();
      playClickSound(620, 0.04);
      window.toggleAppLanguage();
    }
  });

  soundBtn?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  soundBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const nowMs = performance.now();
    if (nowMs - lastSoundToggleTime < 180) return;
    lastSoundToggleTime = nowMs;
    const nextState = !soundEnabled;
    applySoundState(nextState);
    if (nextState) playClickSound(720, 0.07, true);
  });

  modeBtn?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  modeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    playClickSound(500, 0.04);
    themeMenu?.classList.toggle('show');
  });

  themeOptions.forEach(option => {
    option.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
    option.addEventListener('click', () => {
      playClickSound(580, 0.04);
      applyTheme(option.dataset.theme);
      themeMenu?.classList.remove('show');
    });
  });

  refreshBtn?.addEventListener('click', () => location.reload());
  document.addEventListener('click', () => themeMenu?.classList.remove('show'));

  filterPills.forEach(pill => {
    pill.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
    pill.addEventListener('click', () => {
      playClickSound(540, 0.04);
      activeFilter = pill.dataset.filter;
      filterPills.forEach(p => p.classList.toggle('active', p === pill));
      renderGallery();
    });
  });

  galleryGrid?.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.gallery-item')) unlockAudioInstant();
  }, { passive: true });

  galleryGrid?.addEventListener('click', (e) => {
    const card = e.target.closest('.gallery-item');
    if (card) {
      playClickSound(600, 0.05);
      openLightbox(card.dataset.key);
    }
  });

  lightboxBody?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  lightboxBody?.addEventListener('click', (e) => {
    const rect = lightboxBody.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    stepLightbox(clickX < rect.width / 2 ? -1 : 1);
  });

  lightboxDelBtn?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  lightboxDelBtn?.addEventListener('click', () => {
    if (!currentLightboxKey) return;
    playClickSound(360, 0.07);
    if (actionsLocked) {
      showDelPassBar('delete');
      return;
    }
    performDeleteCurrent();
  });

  lightboxLockBtn?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  lightboxLockBtn?.addEventListener('click', () => {
    playClickSound(520, 0.05);
    if (!actionsLocked) {
      applyLockState(true);
      hideDelPassBar();
      return;
    }
    showDelPassBar('unlock');
  });

  delPassToggle?.addEventListener('click', () => {
    if (!delPassInput) return;
    const isHidden = delPassInput.type === 'password';
    delPassInput.type = isHidden ? 'text' : 'password';
    const icon = delPassToggle.querySelector('i');
    if (icon) icon.className = isHidden ? 'fas fa-eye-slash' : 'fas fa-eye';
  });

  delPassConfirm?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  delPassConfirm?.addEventListener('click', () => {
    if (!currentLightboxKey || !delPassInput) return;
    if (!isValidPassword(delPassInput.value)) {
      playClickSound(260, 0.08);
      showToast(t('wrongPass'));
      return;
    }
    applyLockState(false);
    playUnlockSound();
    showToast(t('unlocked'));
    const actionToRun = pendingAction;
    hideDelPassBar();
    if (actionToRun === 'delete') {
      performDeleteCurrent();
    } else if (actionToRun === 'change') {
      triggerImagePicker(currentLightboxKey);
    }
  });

  delPassClose?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  delPassClose?.addEventListener('click', () => {
    playClickSound(420, 0.04);
    hideDelPassBar();
  });

  lightboxChangeBtn?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  lightboxChangeBtn?.addEventListener('click', () => {
    triggerChangeForCurrentLightbox();
  });

  lightboxCloseBtn?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  lightboxCloseBtn?.addEventListener('click', () => {
    playClickSound(420, 0.04);
    closeLightbox();
  });

  lightboxOverlay?.addEventListener('click', (e) => {
    if (e.target === lightboxOverlay) closeLightbox();
  });

  imagePickerInput?.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file || !pendingImageKey) return;

    const targetKey = pendingImageKey;
    pendingImageKey = null;
    unlockAudioInstant();

    const dataUrl = await compressImageFile(file, 1000, 0.78);
    if (!dataUrl) return;

    saveImage(targetKey, dataUrl);
    renderGallery();
    if (currentLightboxKey === targetKey) {
      lightboxImg.style.opacity = '1';
      let chimePlayed = false;
      const triggerOnce = () => {
        if (chimePlayed) return;
        chimePlayed = true;
        playImagePickedSound();
      };
      lightboxImg.onload = triggerOnce;
      lightboxImg.onerror = triggerOnce;
      lightboxImg.src = dataUrl;
      setTimeout(triggerOnce, 180);
    } else {
      playImagePickedSound();
    }
  });

  bottomItems.forEach(btn => {
    btn.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
    btn.addEventListener('click', () => {
      playClickSound(560, 0.04);
      activateTab(btn);
    });
  });

  homeNavItems.forEach(item => {
    item.addEventListener('click', () => {
      unlockAudioInstant();
      playClickSound(560, 0.04);
    });
  });

  openFormBtn?.addEventListener('click', () => {
    popupOverlay?.classList.add('show');
  });

  closeFormBtn?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  closeFormBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    playClickSound(420, 0.04);
    popupOverlay?.classList.remove('show');
  });

  popupCallBtn?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  popupCallBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    playClickSound(620, 0.05);
    const phone = '01718142377';
    const telHref = 'tel:+8801718142377';
    const isSpckPreview = /spck/i.test(navigator.userAgent) || window.location.protocol === 'file:';
    if (isSpckPreview && window.top === window.self) {
      showToast(t('callPreview', phone));
      return;
    }
    const link = document.createElement('a');
    link.href = telHref;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  });

  popupMapBtn?.addEventListener('pointerdown', unlockAudioInstant, { passive: true });
  popupMapBtn?.addEventListener('click', () => playClickSound(620, 0.05));

  popupOverlay?.addEventListener('click', (e) => {
    if (e.target === popupOverlay) popupOverlay.classList.remove('show');
  });

  function submitViaHiddenIframe(endpoint, messageBody) {
    const iframeName = 'formspree_silent_frame';
    let frame = document.getElementById(iframeName);
    if (!frame) {
      frame = document.createElement('iframe');
      frame.id = iframeName;
      frame.name = iframeName;
      frame.style.display = 'none';
      document.body.appendChild(frame);
    }

    const fallbackForm = document.createElement('form');
    fallbackForm.method = 'POST';
    fallbackForm.action = endpoint;
    fallbackForm.target = iframeName;
    fallbackForm.style.display = 'none';

    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = 'message';
    input.value = messageBody;
    fallbackForm.appendChild(input);

    document.body.appendChild(fallbackForm);
    fallbackForm.submit();
    fallbackForm.remove();
  }

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    playClickSound(780, 0.08);

    const endpoint = getFormspreeEndpoint();
    const textarea = contactForm.querySelector('textarea');
    const messageBody = (textarea?.value || '').trim();
    const submitBtn = contactForm.querySelector('.submit-btn');

    if (!messageBody) {
      showToast(t('enterMsg'));
      return;
    }

    if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
      showToast(t('missingEndpoint'));
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = t('sending');
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const jsonResponse = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          message: messageBody
        }),
        signal: controller.signal
      });

      if (jsonResponse.ok) {
        contactForm.reset();
        popupOverlay?.classList.remove('show');
        showToast(t('sent'));
        return;
      }

      const formData = new FormData();
      formData.append('message', messageBody);

      const formResponse = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData,
        signal: controller.signal
      });

      if (!formResponse.ok) {
        throw new Error('Send failed');
      }

      contactForm.reset();
      popupOverlay?.classList.remove('show');
      showToast(t('sent'));
    } catch {
      try {
        submitViaHiddenIframe(endpoint, messageBody);
        contactForm.reset();
        popupOverlay?.classList.remove('show');
        showToast(t('sent'));
      } catch {
        showToast(t('failed'));
      }
    } finally {
      clearTimeout(timeoutId);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = t('sendBtn');
      }
    }
  });
});
