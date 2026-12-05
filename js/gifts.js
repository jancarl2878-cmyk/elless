/**
 * ==========================================================================
 * GIFTS PAGE INTERACTIONS (js/gifts.js)
 * ==========================================================================
 * Customize your photos, song details, and personal love letter below!
 */

const GIFTS_CONFIG = {
  // 1. Photos for Gift 1 ("Our Little Memories") in assets/images/memories/
  //    Edit each photo's `note` below to share what you remember from that day!
  memories: [
    {
      src: 'assets/images/memories/memory-1.jpg',
      alt: 'Close-up selfie wearing a dark green collared shirt',
      caption: 'The first photo I ever saved of you 🥰💗',
      note: 'Diko kalimot ani na pic nimo jud hahahaha kay dira grabe nako ka gigil saimo nindot kaayo ka kumoton, and like grabe jud ka ka cute. Mao pud ni first photo ni na ako na save and ako ge theme sa TikTok og Messenger, maong important kaayo ni sa ako.',
    },
    {
      src: 'assets/images/memories/memory-2.jpg',
      alt: 'Portrait wearing a black top with hair tied back',
      caption: 'Grabe nimo ka gwapa ani na pic 🥺💗',
      note: 'Kani pud na pic grabe nimo ka gwapa, diri ko na inlove pud saimo permi, and tong imo ge send happy kay ko kay dugay rako nag hulat ani na pic nimo.. ahhh i love you ❤️',
    },
    {
      src: 'assets/images/memories/memory-3.jpg',
      alt: 'Two photos together: smiling side by side and a black-and-white side profile from Instagram story',
      caption: 'Taas daw ako ilong sa imo Insta story 😂💗',
      note: 'Kani kay katong ana ka taas ako ilong hahahahaah, nya imo ko ge storya sa insta',
      fit: 'contain',
    },
    {
      src: 'assets/images/memories/memory-4.jpg',
      alt: 'Two cozy photos stacked together from the first visit at home',
      caption: 'First time at home, deep talks & first kiss 🥺💗',
      note: 'Pinaka una nimo di adto balay ahaahha, first time nato ga stora na deep talk and ga hilak og first kiss nako!!!!!!!',
    },
    {
      src: 'assets/images/memories/memory-5.jpg',
      alt: 'Two stacked photos together by a white window curtain smiling warmly',
      caption: 'Second day sa balay & PT ni Sir Marlon 😂💗',
      note: 'Second day nimo sa balay hahaha. pero diko sure kung mao bani kay naa manto time jud na wala ta ka pic ahahah, pero i remeber correctly na grabe nako pugos saimo ahahaha, kay ting himo manto sa pt ni sir marlon hahaha, nya ana pako ting relax nato ahahh rag alat ko',
    },
    {
      src: 'assets/images/memories/memory-6.jpg',
      alt: 'Google Meet movie watch call smiling and doing a peace sign on screen',
      caption: 'G-Meet movie date: "My Husband Is a Boss" 🎬💗',
      note: 'Kani kay katong mag g meet ta kay mag tan\'aw atong "my husband is a boss" ahaahaha, yawa gyod tos aiemie hahahahaha. hooo i miss you elle',
    },
    {
      src: 'assets/images/memories/memory-7.jpg',
      alt: 'Two side-by-side selfies in school uniform highlighting her pretty eyes',
      caption: 'Imong mata jud, grabe ka gwapa 🥺💗',
      note: 'Kani jud imong mata grabe ka gwapa, isa pud ka reason why na fall kay kos imo except sa imo personality kay imo mata jud as\'in grabe ka gwapa ❤️',
      fit: 'contain',
    },
  ],

  // 2. Embedded song configuration ("Pag-Ibig ay Kanibalismo II" by fitterkarma)
  //    Edit `whyChosen` below to write why you picked this song!
  song: {
    title: 'Pag-Ibig ay Kanibalismo II',
    artistNote: 'fitterkarma • Kanibalismo 🎶',
    embedUrl: 'https://open.spotify.com/embed/track/410fyfFghBsxNu45LiNJ24?utm_source=generator',
    spotifyUrl: 'https://open.spotify.com/track/410fyfFghBsxNu45LiNJ24',
    watchUrl: 'https://www.youtube.com/results?search_query=Pag-Ibig+ay+Kanibalismo+II+fitterkarma',
    albumArt: 'assets/images/kanibalismo-cover.jpg',
    whyChosenTitle: '💭 Why I chose this song for you',
    whyChosen:
      'Wala man tay favorite na song pa, like ato ge agreehan gyod, pero kaning Kanibalismo ako ge pili kay mao man ata ni song atong last ge kanta hahahaha. Di ko kalimot ani kay grabe nako ka yabag hahaha, nya ikaw na sakit na kaayo ang kamot. I really loved that moment, Elle — those times mean so much to me, lahi ra gud ta sa personal hahaa, and love kaayo taka jud. Huhu I wish I can hug you right now.',
  },

  // 3. Edit your personal handwritten love letters here!
  letters: [
    {
      prompt: 'Written just for you ✨',
      switchLabel: 'Read Letter 2 🤍',
      salutation: 'For my Elle, Papart, Sugar Plum 💗',
      paragraphs: [
        'I just want to say how much I love you. All the memories we had are so important and meaningful to me. Our relationship shaped who I am today. It made me appreciate life more and taught me not to take for granted what life gives us.',
        'You mean so much to me, not because you made me feel something new, but because you brought life to my broken world. If you just knew how alone I was before you came into my world, you would understand why I can say this.',
        'Those nights when I cried, wondering what to do with life, those nights na I was so alone, no one to talk to, no one to vent out to. Those nights really made me sad. And then I came to a realization that I was just so alone, like I needed someone. And during those times, I saw you. I saw your light.',
        'Every time I went to school, I would always look for you, where you would take a seat, or if you would leave the room. I always tried to look at you just to see your face. I always tried to listen to what you were saying and what your friends were talking about.',
        "I also stalked your social media accounts. There was a time when I accidentally clicked the like button on your post, and I didn't even notice it until a few days later. And the reason I was using Instagram more was because of you. I wanted to understand you more. I wanted to know what you were up to, what your likings were, and what you wanted to do with life.",
        'Then I noticed that you liked going to beautiful places. And that made me fall for you even more because I also love going to beautiful places and admiring the beauty of the Earth.',
        'Elle, you mean so much to me. I love you so much. I never thought I would be this in love with you. Yeah, I knew from the start that I would surely love you unconditionally, but I never expected it to be this deep. Like, I love you so much eh. I would choose you over anything else.',
        'Hoo, Elle, IDK what to say, but one thing is clear: I really love you. You gave something to me. You made me feel loved.',
      ],
      signoff: '',
      signature: 'I love you so much, Elle. ❤️',
    },
    {
      prompt: 'From the deepest part of my heart 🤍',
      switchLabel: 'Read Letter 1 💗',
      salutation: '',
      paragraphs: [
        "Elle, I know I hurt you many times, and I regret all of it. That's why I always try to change the things that are wrong with me. I just want to change because why wouldn't I change myself for the girl that I love the most?",
        "Elle, I love you more than anything. All those misunderstandings, Elle, I never meant those things. Never ni-cross sa akong mind na pasakitan tika og tuyo. And if I did that, then that's not me anymore.",
        "Our situation right now is really hard, Elle. That's why I'm trying to stay strong here. I will not let this break us. Yes, I know you hate me for what I did, and nothing I say will change that. And I am so sorry for it, Elle. I really am.",
        "I am not asking for forgiveness, Elle. It's okay if you hate me, really. Hate me all you want, and I won't take that as a reason to hate you, because I will never hate you, Elle. Even if you do something horrible to me, I will not hate you, because I know that's not the real you, Elle.",
        "I know you. You're kind, you forgive others, you love people, and you're joyful. I always see those things in you.",
      ],
      signoff: '',
      signature: 'I love you, Elle. ❤️',
    },
  ],
};

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const floatingBg = document.getElementById('floatingBg');

  if (!prefersReducedMotion && floatingBg) {
    createMidnightSky(floatingBg, 28, 12);
  }

  initModals(prefersReducedMotion);
  initGallery();
  initMusicPlayer();
  initLoveLetter(prefersReducedMotion);
});

/* ==========================================================================
   MODAL MANAGEMENT
   ========================================================================== */
function initModals(prefersReducedMotion) {
  const openButtons = document.querySelectorAll('[data-open-modal]');
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  const backdrops = document.querySelectorAll('.modal-backdrop');

  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-open-modal');
      const modal = document.getElementById(targetId);
      if (!modal) return;

      if (btn.classList.contains('gift-medallion') && !prefersReducedMotion) {
        btn.classList.add('is-clicking');
        setTimeout(() => {
          btn.classList.remove('is-clicking');
          openModal(modal);
        }, 150);
      } else {
        openModal(modal);
      }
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
  const lightboxNoteBox = document.getElementById('lightboxNoteBox');
  const lightboxNoteText = document.getElementById('lightboxNoteText');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const memories = GIFTS_CONFIG.memories;
  let currentIndex = 0;

  galleryGrid.innerHTML = '';
  memories.forEach((item, index) => {
    const cardBtn = document.createElement('button');
    cardBtn.type = 'button';
    cardBtn.className = item.fit === 'contain' ? 'memory-polaroid memory-polaroid--contain' : 'memory-polaroid';
    cardBtn.style.setProperty('--card-index', String(index));
    cardBtn.setAttribute('aria-label', `Click picture to enlarge: ${item.caption}`);

    cardBtn.innerHTML = `
      <span class="memory-tape" aria-hidden="true"></span>
      <span class="memory-thumb-wrap">
        <img src="${item.src}" alt="${escapeHtml(item.alt)}" loading="lazy" />
        <span class="memory-hover-overlay" aria-hidden="true">
          <span class="memory-hover-badge">Click to view ✨</span>
        </span>
      </span>
      <span class="memory-caption">${escapeHtml(item.caption)}</span>
      <span class="memory-click-hint" aria-hidden="true">Click picture 💭</span>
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
    if (lightboxNoteBox && lightboxNoteText) {
      lightboxNoteText.textContent = item.note || '';
      lightboxNoteBox.hidden = !item.note;
    }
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
   GIFT 2: EMBEDDED MUSIC PLAYER ("Pag-Ibig ay Kanibalismo II")
   ========================================================================== */
function initMusicPlayer() {
  const albumArt = document.getElementById('albumArt');
  const songTitle = document.getElementById('songTitle');
  const songArtist = document.getElementById('songArtist');
  const spotifyExternalLink = document.getElementById('spotifyExternalLink');
  const musicExternalLink = document.getElementById('musicExternalLink');
  const songWhyTitle = document.getElementById('songWhyTitle');
  const songWhyText = document.getElementById('songWhyText');
  const songStoryCard = document.getElementById('songStoryCard');

  songTitle.textContent = GIFTS_CONFIG.song.title;
  songArtist.textContent = GIFTS_CONFIG.song.artistNote;
  albumArt.src = GIFTS_CONFIG.song.albumArt;
  if (spotifyExternalLink) {
    spotifyExternalLink.href = GIFTS_CONFIG.song.spotifyUrl;
  }
  if (musicExternalLink) {
    musicExternalLink.href = GIFTS_CONFIG.song.watchUrl;
  }
  if (songWhyTitle && GIFTS_CONFIG.song.whyChosenTitle) {
    songWhyTitle.textContent = GIFTS_CONFIG.song.whyChosenTitle;
  }
  if (songWhyText && songStoryCard) {
    songWhyText.textContent = GIFTS_CONFIG.song.whyChosen || '';
    songStoryCard.hidden = !GIFTS_CONFIG.song.whyChosen;
  }
}

/* ==========================================================================
   GIFT 3: ANIMATED ENVELOPE & HANDWRITTEN LOVE LETTER
   ========================================================================== */
const ENVELOPE_PROMPT_DEFAULT = 'Choose an envelope to open your letters ✨';
let activeEnvelopeTimer = null;

function initLoveLetter(prefersReducedMotion) {
  const envelopeStage = document.getElementById('envelopeStage');
  const loveLetter = document.getElementById('loveLetter');
  const letterPromptText = document.getElementById('letterPromptText');
  const letterSalutation = document.getElementById('letterSalutation');
  const letterBody = document.getElementById('letterBody');
  const letterSignoff = document.getElementById('letterSignoff');
  const letterSignature = document.getElementById('letterSignature');
  const letterSparkles = document.getElementById('letterSparkles');
  const backToEnvelopesBtn = document.getElementById('backToEnvelopesBtn');
  const switchEnvelopeBtn = document.getElementById('switchEnvelopeBtn');
  const letterModalPanel = document.querySelector('#letterModal .modal-panel--letter');
  const envelopes = Array.from(document.querySelectorAll('#envelopeStage .envelope[data-envelope-index]'));
  const openButtons = Array.from(document.querySelectorAll('#envelopeStage [data-envelope-index].btn'));

  let activeLetterIndex = 0;

  function renderLetter(index, updatePrompt = true) {
    const letter = GIFTS_CONFIG.letters[index] || GIFTS_CONFIG.letters[0];
    activeLetterIndex = index;

    letterSalutation.textContent = letter.salutation;
    letterSalutation.hidden = !letter.salutation;
    letterBody.innerHTML = letter.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join('');
    letterSignoff.textContent = letter.signoff;
    letterSignoff.hidden = !letter.signoff;
    letterSignature.textContent = letter.signature;
    if (updatePrompt) {
      letterPromptText.textContent = letter.prompt;
    }
    switchEnvelopeBtn.textContent = letter.switchLabel;
  }

  renderLetter(0, false);
  letterPromptText.textContent = ENVELOPE_PROMPT_DEFAULT;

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

  function triggerOpenEnvelope(index) {
    const envelope = envelopes[index];
    if (!envelope || envelope.classList.contains('is-open')) return;

    if (activeEnvelopeTimer) {
      clearTimeout(activeEnvelopeTimer);
      activeEnvelopeTimer = null;
    }

    envelope.classList.add('is-open');
    envelope.setAttribute('aria-expanded', 'true');
    openButtons.forEach((btn) => {
      btn.disabled = true;
    });
    letterPromptText.textContent = 'Opening your letter... 💌';

    const delay = prefersReducedMotion ? 80 : 750;
    activeEnvelopeTimer = setTimeout(() => {
      activeEnvelopeTimer = null;
      renderLetter(index);
      envelopeStage.hidden = true;
      loveLetter.hidden = false;
      if (letterModalPanel) letterModalPanel.scrollTop = 0;
    }, delay);
  }

  envelopes.forEach((envelope) => {
    const index = Number(envelope.dataset.envelopeIndex);
    envelope.addEventListener('click', () => triggerOpenEnvelope(index));
    envelope.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        triggerOpenEnvelope(index);
      }
    });
  });

  openButtons.forEach((btn) => {
    const index = Number(btn.dataset.envelopeIndex);
    btn.addEventListener('click', () => triggerOpenEnvelope(index));
  });

  if (backToEnvelopesBtn) {
    backToEnvelopesBtn.addEventListener('click', resetEnvelopeState);
  }

  if (switchEnvelopeBtn) {
    switchEnvelopeBtn.addEventListener('click', () => {
      const nextIndex = activeLetterIndex === 0 ? 1 : 0;
      renderLetter(nextIndex);
      if (letterModalPanel) letterModalPanel.scrollTop = 0;
    });
  }
}

function resetEnvelopeState() {
  if (activeEnvelopeTimer) {
    clearTimeout(activeEnvelopeTimer);
    activeEnvelopeTimer = null;
  }

  const envelopeStage = document.getElementById('envelopeStage');
  const loveLetter = document.getElementById('loveLetter');
  const letterPromptText = document.getElementById('letterPromptText');
  const envelopes = document.querySelectorAll('#envelopeStage .envelope[data-envelope-index]');
  const openButtons = document.querySelectorAll('#envelopeStage [data-envelope-index].btn');

  if (!envelopeStage) return;
  envelopes.forEach((envelope) => {
    envelope.classList.remove('is-open');
    envelope.setAttribute('aria-expanded', 'false');
  });
  openButtons.forEach((btn) => {
    btn.disabled = false;
  });
  envelopeStage.hidden = false;
  loveLetter.hidden = true;
  letterPromptText.textContent = ENVELOPE_PROMPT_DEFAULT;
}

/* ==========================================================================
   HELPERS
   ========================================================================== */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function createMidnightSky(container, starCount, floatCount) {
  const starSymbols = ['✦', '✧', '·', '⋆'];
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('span');
    star.className = 'sky-star';
    star.textContent = starSymbols[i % starSymbols.length];
    star.style.left = `${(Math.random() * 98).toFixed(2)}%`;
    star.style.top = `${(Math.random() * 92).toFixed(2)}%`;
    star.style.fontSize = `${(0.65 + Math.random() * 0.75).toFixed(2)}rem`;
    star.style.animationDuration = `${(1.8 + Math.random() * 2.8).toFixed(2)}s`;
    star.style.animationDelay = `${(Math.random() * -3).toFixed(2)}s`;
    container.appendChild(star);
  }

  const symbols = ['💗', '✨', '🌙', '💫', '🩷'];
  for (let i = 0; i < floatCount; i++) {
    const el = document.createElement('span');
    if (i % 2 === 0) {
      el.className = 'firefly';
    } else {
      el.className = 'floating-particle';
      el.textContent = symbols[i % symbols.length];
      el.style.fontSize = `${(0.85 + Math.random() * 0.7).toFixed(2)}rem`;
    }

    const left = Math.random() * 100;
    const duration = 10 + Math.random() * 9;
    const delay = Math.random() * -14;
    const drift = (Math.random() - 0.5) * 70;
    const rot = (Math.random() - 0.5) * 60;

    el.style.left = `${left.toFixed(2)}%`;
    el.style.animationDuration = `${duration.toFixed(2)}s`;
    el.style.animationDelay = `${delay.toFixed(2)}s`;
    el.style.setProperty('--drift', `${drift.toFixed(0)}px`);
    el.style.setProperty('--rot', `${rot.toFixed(0)}deg`);

    container.appendChild(el);
  }
}
