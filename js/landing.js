/**
 * ==========================================================================
 * LANDING PAGE INTERACTIONS (js/landing.js)
 * ==========================================================================
 * Customize the greeting messages, NO-click sequence, and GIF paths below!
 */

const LANDING_CONFIG = {
  initial: {
    question: 'Will you love me? 🥺',
    subtitle: 'Hey you! I have a little question for you...',
    gif: 'assets/gifs/happy.gif',
    alt: 'Cute animated character smiling and holding a pink heart',
    yesLabel: 'YES! ❤️',
    noLabel: 'NO 😿',
  },

  // Sequence of reactions each time the NO button is clicked (at least 6+)
  noSequence: [
    {
      question: 'Are you sure? 🥺',
      subtitle: 'Wait... maybe you clicked the wrong button by accident?',
      gif: 'assets/gifs/confused.gif',
      alt: 'Cute animated character tilting its head in confusion',
      noLabel: 'Still no 😿',
    },
    {
      question: 'Really sure? Think again! 💗',
      subtitle: 'Look how cute and squishy I am though...',
      gif: 'assets/gifs/pout.gif',
      alt: 'Cute animated character pouting with puffed cheeks',
      noLabel: 'Nope! 🙈',
    },
    {
      question: 'But... what if I give you unlimited hugs? 🥹',
      subtitle: 'Plus forehead kisses and your favorite snacks!',
      gif: 'assets/gifs/begging.gif',
      alt: 'Cute animated character clasping paws and begging',
      noLabel: 'Hmm... no? 🥺',
    },
    {
      question: "You're breaking my little heart! 💔",
      subtitle: 'Even the stars are getting teary-eyed right now...',
      gif: 'assets/gifs/crying.gif',
      alt: 'Cute animated character crying cartoon waterfall tears',
      noLabel: 'Sorryy 😭',
    },
    {
      question: 'Pretty please? Just say YES! 😭',
      subtitle: 'My tiny heart cannot take much more of this!',
      gif: 'assets/gifs/heartbroken.gif',
      alt: 'Cute animated character dramatically heartbroken under a tiny cloud',
      noLabel: 'Nooo 💔',
    },
    {
      question: 'Okay, I think you know the answer already! 💗',
      subtitle: 'Just look at those big pleading eyes...',
      gif: 'assets/gifs/pleading.gif',
      alt: 'Cute animated character begging with huge sparkling eyes',
      noLabel: 'Still testing... 👀',
    },
    {
      question: "Look at that YES button... it's waiting for you!",
      subtitle: "It's practically glowing for you to press it! ✨",
      gif: 'assets/gifs/determined.gif',
      alt: 'Cute animated character cheering towards the YES button',
      noLabel: 'Try me 😼',
    },
    {
      question: "I won't give up! HAHAHA 🥺",
      subtitle: 'Resistance is futile — that giant YES button loves you too much!',
      gif: 'assets/gifs/determined.gif',
      alt: 'Cute animated character cheering playfully and refusing to give up',
      noLabel: 'Okay maybe? 💗',
    },
  ],

  celebration: {
    heading: 'YAYYYYY! YOU SAID YES! 💗',
    subtext: 'Opening your special surprises... ✨',
    gif: 'assets/gifs/celebration.gif',
    redirectUrl: 'gifts.html',
    redirectDelayMs: 2100,
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const floatingBg = document.getElementById('floatingBg');
  const landingWrapper = document.getElementById('landingWrapper');
  const characterGif = document.getElementById('characterGif');
  const mainQuestion = document.getElementById('mainQuestion');
  const greetingSubtitle = document.getElementById('greetingSubtitle');
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  const celebrationOverlay = document.getElementById('celebrationOverlay');
  const confettiLayer = document.getElementById('confettiLayer');
  const celebrationHeading = document.getElementById('celebrationHeading');
  const celebrationSubtext = document.getElementById('celebrationSubtext');
  const celebrationGif = document.getElementById('celebrationGif');

  let noClicks = 0;
  let isCelebrating = false;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Preload reaction GIFs so transitions feel instantaneous
  preloadImages([
    LANDING_CONFIG.initial.gif,
    LANDING_CONFIG.celebration.gif,
    ...LANDING_CONFIG.noSequence.map((step) => step.gif),
  ]);

  // Spawn soft floating background hearts & sparkles
  if (!prefersReducedMotion && floatingBg) {
    createFloatingParticles(floatingBg, 18);
  }

  // Handle NO button clicks
  noBtn.addEventListener('click', () => {
    if (isCelebrating) return;

    noClicks += 1;
    const sequence = LANDING_CONFIG.noSequence;
    const stepData = sequence[Math.min(noClicks - 1, sequence.length - 1)];

    // 1. Update heading & subtitle with pop animation
    mainQuestion.textContent = stepData.question;
    greetingSubtitle.textContent = stepData.subtitle;
    retriggerAnimation(mainQuestion, 'is-popping');

    // 2. Smoothly swap character GIF
    swapCharacterGif(characterGif, stepData.gif, stepData.alt);

    // 3. Progressively grow YES button (step 1 .. 8)
    const growthStep = Math.min(noClicks, 8);
    yesBtn.dataset.step = String(growthStep);

    // Update YES label slightly at later stages for extra charm
    const yesLabelSpan = yesBtn.querySelector('.btn-label');
    if (growthStep >= 7) {
      yesLabelSpan.textContent = 'YES!! CLICK ME! 💖';
    } else if (growthStep >= 5) {
      yesLabelSpan.textContent = 'YES PLEASE! 💗';
    }

    // 4. Playful NO button reaction (shake + gentle shrink without disappearing)
    const noLabelSpan = noBtn.querySelector('.btn-label');
    noLabelSpan.textContent = stepData.noLabel;
    const noScale = Math.max(0.76, 1 - noClicks * 0.03);
    noBtn.style.setProperty('--no-scale', noScale.toFixed(2));
    noBtn.style.transform = `scale(${noScale.toFixed(2)})`;
    retriggerAnimation(noBtn, 'is-shaking');
  });

  // Handle YES button click -> Celebration + Transition to gifts.html
  yesBtn.addEventListener('click', () => {
    if (isCelebrating) return;
    isCelebrating = true;

    yesBtn.disabled = true;
    noBtn.disabled = true;

    celebrationHeading.textContent = LANDING_CONFIG.celebration.heading;
    celebrationSubtext.textContent = LANDING_CONFIG.celebration.subtext;
    celebrationGif.src = LANDING_CONFIG.celebration.gif;

    celebrationOverlay.hidden = false;

    if (!prefersReducedMotion) {
      launchConfetti(confettiLayer, 55);
    }

    const delay = prefersReducedMotion ? 900 : LANDING_CONFIG.celebration.redirectDelayMs;

    setTimeout(() => {
      landingWrapper.classList.add('is-leaving');
      celebrationOverlay.classList.add('is-navigating');
    }, Math.max(0, delay - 420));

    setTimeout(() => {
      window.location.href = LANDING_CONFIG.celebration.redirectUrl;
    }, delay);
  });
});

/**
 * Smoothly crossfades the character GIF without an abrupt blink.
 */
function swapCharacterGif(imgEl, nextSrc, nextAlt) {
  if (!imgEl || imgEl.getAttribute('src') === nextSrc) {
    if (nextAlt) imgEl.alt = nextAlt;
    return;
  }

  imgEl.classList.add('is-swapping');
  setTimeout(() => {
    imgEl.src = nextSrc;
    if (nextAlt) imgEl.alt = nextAlt;
    imgEl.classList.remove('is-swapping');
  }, 150);
}

/**
 * Restarts a CSS keyframe class cleanly.
 */
function retriggerAnimation(el, className) {
  el.classList.remove(className);
  void el.offsetWidth; // Force reflow so animation restarts
  el.classList.add(className);
}

/**
 * Preloads GIFs so reaction switches are snappy.
 */
function preloadImages(urls) {
  const unique = [...new Set(urls)];
  unique.forEach((url) => {
    const img = new Image();
    img.src = url;
  });
}

/**
 * Generates gentle floating hearts and sparkles in the background.
 */
function createFloatingParticles(container, count) {
  const symbols = ['💗', '💖', '💕', '✨', '🌸', '🩷'];
  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.className = 'floating-particle';
    span.textContent = symbols[i % symbols.length];

    const left = Math.random() * 100;
    const duration = 9 + Math.random() * 9;
    const delay = Math.random() * -14;
    const size = 0.85 + Math.random() * 0.95;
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

/**
 * Launches celebratory hearts & pastel confetti pieces on YES click.
 */
function launchConfetti(container, count) {
  const items = ['💗', '💖', '✨', '🌸', '🎉', '💕', '🩷', '⭐'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.textContent = items[i % items.length];

    const left = Math.random() * 100;
    const duration = 1.6 + Math.random() * 1.4;
    const delay = Math.random() * 0.5;
    const driftX = (Math.random() - 0.5) * 140;
    const rot = (Math.random() - 0.5) * 540;

    piece.style.left = `${left.toFixed(2)}%`;
    piece.style.animationDuration = `${duration.toFixed(2)}s`;
    piece.style.animationDelay = `${delay.toFixed(2)}s`;
    piece.style.setProperty('--cx', `${driftX.toFixed(0)}px`);
    piece.style.setProperty('--crot', `${rot.toFixed(0)}deg`);

    container.appendChild(piece);
  }
}
