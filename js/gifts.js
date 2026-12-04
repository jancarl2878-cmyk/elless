/**
 * ==========================================================================
 * GIFTS PAGE INTERACTIONS (js/gifts.js)
 * ==========================================================================
 * Customize your photos, song details, and personal love letter below!
 */

const GIFTS_CONFIG = {
  // 1. Photos for Gift 1 ("Our Little Memories") in assets/images/memories/
  memories: [
    {
      src: 'assets/images/memories/memory-1.jpg',
      alt: 'Smiling by the beach in a striped shirt under green leaves',
      caption: 'Sunny days & beachside smiles 🌊',
    },
    {
      src: 'assets/images/memories/memory-2.jpg',
      alt: 'Smiling while sitting on a wooden bench under the shade of a tree',
      caption: 'My favorite view under the trees 🌿',
    },
    {
      src: 'assets/images/memories/memory-3.jpg',
      alt: 'Cute close-up selfie smiling warmly',
      caption: "This is the only picture I have of you because you didn't even send me any cute pictures. 🥺🫶",
    },
  ],

  // 2. Embedded song configuration ("Last Night on Earth" by Green Day)
  song: {
    title: 'Last Night on Earth',
    artistNote: 'Green Day • 21st Century Breakdown ✨',
    embedUrl: 'https://open.spotify.com/embed/track/5TpPSTItCwtZ8Sltr3vdzm?utm_source=generator',
    spotifyUrl: 'https://open.spotify.com/track/5TpPSTItCwtZ8Sltr3vdzm',
    watchUrl: 'https://www.youtube.com/watch?v=xg_Y7Or_hWM',
    albumArt: 'assets/images/album-art.png',
  },

  // 3. Edit your personal handwritten love letter here!
  letter: {
    salutation: 'For my Agtang,',
    paragraphs: [
      "I just want to take a moment to remind you how much you mean to me. I'm not always good at expressing my feelings, but I hope you know how special you are to me.",
      "I want you to feel loved, appreciated, and valued, not only through my words but also through my actions. I don't want to be someone who makes promises without keeping them. I want to show you that my intentions are genuine and that I'm willing to put effort into making this relationship work.",
      "I know we're not perfect, and there may be times when we misunderstand each other or face difficult situations. But I hope we always choose to communicate, understand, and work things out together. I don't expect everything to be perfect. I just want us to grow, learn, and become better for each other.",
      'Thank you for coming into my life and for being someone I genuinely care about. I appreciate even the smallest things about you, and I hope I can continue giving you reasons to smile.',
      "I want the best for you, your dreams, your happiness, and everything you're working hard for. I'll always support you and remind you that you don't have to face everything alone.",
    ],
    signoff: '',
    signature: 'ILOVEYOUUUUU MORE LOVEEEE!!!🥹🫶😘💌',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const floatingBg = document.getElementById('floatingBg');

  if (!prefersReducedMotion && floatingBg) {
    createFloatingParticles(floatingBg, 16);
  }

  initModals();
  initGallery();
  initMusicPlayer();
  initLoveLetter(prefersReducedMotion);
});

/* ==========================================================================
   MODAL MANAGEMENT
   ========================================================================== */
function initModals() {
  const openButtons = document.querySelectorAll('[data-open-modal]');
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  const backdrops = document.querySelectorAll('.modal-backdrop');

  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-open-modal');
      const modal = document.getElementById(targetId);
      if (modal) openModal(modal);
    });
  });

  closeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-backdrop');
      if (modal) closeModal(modal);
    });
  });

  backdrops.forEach((backdrop) => {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;

    // Close lightbox first if it's open
    const lightbox = document.getElementById('lightbox');
    if (lightbox && !lightbox.hidden) {
      lightbox.hidden = true;
      return;
    }

    const activeModal = document.querySelector('.modal-backdrop:not([hidden])');
    if (activeModal) {
      closeModal(activeModal);
    }
  });
}

function openModal(modal) {
  modal.hidden = false;
  document.body.classList.add('modal-open');

  // Load embedded song cleanly only when the music modal opens
  if (modal.id === 'musicModal') {
    const musicEmbed = document.getElementById('musicEmbed');
    if (musicEmbed && !musicEmbed.getAttribute('src')) {
      musicEmbed.src = GIFTS_CONFIG.song.embedUrl;
    }
  }

  // Move focus to the close button for keyboard accessibility
  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  modal.hidden = true;
  document.body.classList.remove('modal-open');

  // Clear embedded song iframe when closing so playback stops cleanly
  if (modal.id === 'musicModal') {
    const musicEmbed = document.getElementById('musicEmbed');
    if (musicEmbed) {
      musicEmbed.removeAttribute('src');
    }
  }

  // Reset envelope animation state when letter modal is closed
  if (modal.id === 'letterModal') {
    resetEnvelopeState();
  }
}

/* ==========================================================================
   GIFT 1: PHOTO GALLERY & LIGHTBOX
   ========================================================================== */
function initGallery() {
  const galleryGrid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaptionText = document.getElementById('lightboxCaptionText');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const memories = GIFTS_CONFIG.memories;
  let currentIndex = 0;

  galleryGrid.innerHTML = '';
  memories.forEach((item, index) => {
    const cardBtn = document.createElement('button');
    cardBtn.type = 'button';
    cardBtn.className = 'memory-polaroid';
    cardBtn.setAttribute('aria-label', `Enlarge photo: ${item.caption}`);

    cardBtn.innerHTML = `
      <span class="memory-thumb-wrap">
        <img src="${item.src}" alt="${escapeHtml(item.alt)}" loading="lazy" />
      </span>
      <span class="memory-caption">${escapeHtml(item.caption)}</span>
    `;

    cardBtn.addEventListener('click', () => openLightbox(index));
    galleryGrid.appendChild(cardBtn);
  });

  function openLightbox(index) {
    currentIndex = (index + memories.length) % memories.length;
    renderLightboxSlide();
    lightbox.hidden = false;
    lightboxClose.focus();
  }

  function renderLightboxSlide() {
    const item = memories[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaptionText.textContent = item.caption;
    lightboxCounter.textContent = `${currentIndex + 1} / ${memories.length}`;
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + memories.length) % memories.length;
    renderLightboxSlide();
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % memories.length;
    renderLightboxSlide();
  }

  lightboxClose.addEventListener('click', () => {
    lightbox.hidden = true;
  });

  lightboxPrev.addEventListener('click', showPrev);
  lightboxNext.addEventListener('click', showNext);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      lightbox.hidden = true;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'ArrowLeft') showPrev();
    if (event.key === 'ArrowRight') showNext();
  });
}

/* ==========================================================================
   GIFT 2: EMBEDDED MUSIC PLAYER ("Last Night on Earth")
   ========================================================================== */
function initMusicPlayer() {
  const albumArt = document.getElementById('albumArt');
  const songTitle = document.getElementById('songTitle');
  const songArtist = document.getElementById('songArtist');
  const spotifyExternalLink = document.getElementById('spotifyExternalLink');
  const musicExternalLink = document.getElementById('musicExternalLink');

  songTitle.textContent = GIFTS_CONFIG.song.title;
  songArtist.textContent = GIFTS_CONFIG.song.artistNote;
  albumArt.src = GIFTS_CONFIG.song.albumArt;
  if (spotifyExternalLink) {
    spotifyExternalLink.href = GIFTS_CONFIG.song.spotifyUrl;
  }
  if (musicExternalLink) {
    musicExternalLink.href = GIFTS_CONFIG.song.watchUrl;
  }
}

/* ==========================================================================
   GIFT 3: ANIMATED ENVELOPE & HANDWRITTEN LOVE LETTER
   ========================================================================== */
function initLoveLetter(prefersReducedMotion) {
  const envelope = document.getElementById('envelope');
  const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
  const envelopeStage = document.getElementById('envelopeStage');
  const loveLetter = document.getElementById('loveLetter');
  const letterPromptText = document.getElementById('letterPromptText');
  const letterSalutation = document.getElementById('letterSalutation');
  const letterBody = document.getElementById('letterBody');
  const letterSignoff = document.getElementById('letterSignoff');
  const letterSignature = document.getElementById('letterSignature');
  const letterSparkles = document.getElementById('letterSparkles');

  // Populate handwritten love letter from config
  letterSalutation.textContent = GIFTS_CONFIG.letter.salutation;
  letterBody.innerHTML = GIFTS_CONFIG.letter.paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');
  letterSignoff.textContent = GIFTS_CONFIG.letter.signoff;
  letterSignoff.hidden = !GIFTS_CONFIG.letter.signoff;
  letterSignature.textContent = GIFTS_CONFIG.letter.signature;

  // Add subtle floating hearts inside letter modal
  if (!prefersReducedMotion && letterSparkles) {
    const icons = ['💗', '✨', '💕', '🌸'];
    for (let i = 0; i < 8; i++) {
      const span = document.createElement('span');
      span.className = 'letter-float-heart';
      span.textContent = icons[i % icons.length];
      span.style.left = `${10 + i * 11}%`;
      span.style.animationDelay = `${i * 0.45}s`;
      letterSparkles.appendChild(span);
    }
  }

  function triggerOpenEnvelope() {
    if (envelope.classList.contains('is-open')) return;

    envelope.classList.add('is-open');
    envelope.setAttribute('aria-expanded', 'true');
    openEnvelopeBtn.disabled = true;
    letterPromptText.textContent = 'Opening your letter... 💌';

    const delay = prefersReducedMotion ? 80 : 750;
    setTimeout(() => {
      envelopeStage.hidden = true;
      loveLetter.hidden = false;
      letterPromptText.textContent = 'Written just for you ✨';
    }, delay);
  }

  envelope.addEventListener('click', triggerOpenEnvelope);
  openEnvelopeBtn.addEventListener('click', triggerOpenEnvelope);

  envelope.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      triggerOpenEnvelope();
    }
  });
}

function resetEnvelopeState() {
  const envelope = document.getElementById('envelope');
  const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
  const envelopeStage = document.getElementById('envelopeStage');
  const loveLetter = document.getElementById('loveLetter');
  const letterPromptText = document.getElementById('letterPromptText');

  if (!envelope) return;
  envelope.classList.remove('is-open');
  envelope.setAttribute('aria-expanded', 'false');
  openEnvelopeBtn.disabled = false;
  envelopeStage.hidden = false;
  loveLetter.hidden = true;
  letterPromptText.textContent = 'Tap the heart seal to open your letter ✨';
}

/* ==========================================================================
   HELPERS
   ========================================================================== */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function createFloatingParticles(container, count) {
  const symbols = ['💗', '💖', '💕', '✨', '🌸', '🩷'];
  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.className = 'floating-particle';
    span.textContent = symbols[i % symbols.length];

    const left = Math.random() * 100;
    const duration = 10 + Math.random() * 9;
    const delay = Math.random() * -14;
    const size = 0.85 + Math.random() * 0.9;
    const drift = (Math.random() - 0.5) * 70;
    const rot = (Math.random() - 0.5) * 60;

    span.style.left = `${left.toFixed(2)}%`;
    span.style.fontSize = `${size.toFixed(2)}rem`;
    span.style.animationDuration = `${duration.toFixed(2)}s`;
    span.style.animationDelay = `${delay.toFixed(2)}s`;
    span.style.setProperty('--drift', `${drift.toFixed(0)}px`);
    span.style.setProperty('--rot', `${rot.toFixed(0)}deg`);

    container.appendChild(span);
  }
}
