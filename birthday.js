/* ═══════════════════════════════════════════════════
   BIRTHDAY WISH — Full Interactive Logic
   ═══════════════════════════════════════════════════

   HOW TO CUSTOMISE:
   ─────────────────
   1. Edit the QUESTIONS array below with your funny questions & answers.
   2. Edit the WISHES array with your heartfelt birthday wishes.
   3. In birthday.html, replace YOUR_PHOTO_1.jpg etc. with your real filenames.
   4. In birthday.html, replace YOUR_AUDIO_FILE.mp3 with your real audio file.

   ═══════════════════════════════════════════════════ */


'use strict';

/* ──────────────────────────────────────────────────
   ① QUESTIONS (funny quiz before the wishes start)
   ────────────────────────────────────────────────── */
const QUESTIONS = [
    {
        emoji: '😂',
        q:   'Who is the funniest person you know?',
        opts: ['Obviously me 😌', 'My love! 💖', 'My cat 🐱', 'No one beats me lol'],
        fun: ['Okay good answer 😌', 'I knew it! 💖', 'Honestly valid 😂', 'We love the confidence 👑']
    },
    {
        emoji: '🕵️',
        q:   'How many secrets do you actually keep?',
        opts: ['All of them 🤐', 'Uh... most?', 'I may have slipped once 😬', 'I am a vault 🔐'],
        fun: ['Sure sure 👀', 'Define "most" lol', 'WE NEED TO TALK 👀', 'A true legend 🔐']
    },
    {
        emoji: '💗',
        q:   'How Much You Think I Love You?',
        opts: ['A Little 🙈', 'Little 😊', 'Little More 💕', 'More Than You 💖'],
        fun: ['Aww but it\'s wayyyy more than that 💖', 'Just a little? I beg to differ 😏', 'Getting warmer... 💕', 'You already know it 💖✨']
    },
    {
        emoji: '🫣',
        q:   'Do You Think I\'m Obsessed With You?',
        opts: ['No 🙅', 'Yes 😂', 'May Be 🤔', 'Obviously 😍'],
        fun: ['Wrong! Completely obsessed 😂', 'At least you\'re honest 😂💕', 'No maybes about it 😏', 'See? You get it 👑💖']
    },
    {
        emoji: '💌',
        q:   'Be honest — you already know I love you, right?',
        opts: ['Of course 💖', 'Duh, my love 💅', 'I knew all along ✨', 'Always 🥺'],
        fun: ['Always and forever 💖', 'Obviously 💅', 'And I always will ✨', '🥺💕 you too forever']
    }
];

/* ──────────────────────────────────────────────────
   ② WISHES (shown after the quiz, one by one)
   ────────────────────────────────────────────────── */
const WISHES = [
    `Happy Birthday, my absolute favourite human! 🎉\n\nYou deserve every good thing the universe has to offer — every laugh, every adventure, every spontaneous midnight snack. Today is <em>all about you</em>.`,

    `Thank you for being the kind of friend who shows up, no matter what. For keeping my secrets and for being my safe place. I genuinely don't know what I'd do without you. 💕`,

    `Here's to another year of us causing chaos, making memories, and somehow making everything better just by being together. I love you to the moon and back, my love. Now go have the most amazing birthday ever. 🌙✨`
];

/* ──────────────────────────────────────────────────
   STATE
   ────────────────────────────────────────────────── */
let qIndex   = 0;   // current question index
let wIndex   = 0;   // current wish index
let gIndex   = 0;   // current gallery index

/* ──────────────────────────────────────────────────
   DOM HELPERS
   ────────────────────────────────────────────────── */
const $ = id => document.getElementById(id);

function showSection(id) {
    document.querySelectorAll('.section').forEach(s => {
        s.classList.remove('active');
    });
    const el = document.getElementById(id);
    el.classList.add('active');
}

/* ──────────────────────────────────────────────────
   PARTICLES
   ────────────────────────────────────────────────── */
(function spawnParticles() {
    const container = $('particles');
    const EMOJIS    = ['💖', '✨', '🌸', '⭐', '💫', '🎀', '🌷', '✦'];

    function spawn() {
        const el = document.createElement('div');
        el.className  = 'particle';
        el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
        el.style.left            = Math.random() * 100 + 'vw';
        el.style.bottom          = '-30px';
        el.style.fontSize        = (Math.random() * 14 + 10) + 'px';
        el.style.animationDuration = (Math.random() * 5 + 5) + 's';
        el.style.animationDelay  = '0s';
        container.appendChild(el);
        setTimeout(() => el.remove(), 10500);
    }

    setInterval(spawn, 600);
    // Spawn a few immediately
    for (let i = 0; i < 5; i++) setTimeout(spawn, i * 120);
})();

/* ──────────────────────────────────────────────────
   SECTION 1 — LANDING
   ────────────────────────────────────────────────── */
$('btn-start').addEventListener('click', () => {
    startMusic();          // ← music starts right here on first tap
    showSection('s-questions');
    renderQuestion();
});

/* ──────────────────────────────────────────────────
   SECTION 2 — QUESTIONS
   ────────────────────────────────────────────────── */
function renderQuestion() {
    const q   = QUESTIONS[qIndex];
    const total = QUESTIONS.length;

    // Progress
    $('q-count').textContent   = `${qIndex + 1} / ${total}`;
    $('q-bar-fill').style.width = `${((qIndex + 1) / total) * 100}%`;

    // Animate emoji & text in
    const emojiEl = $('q-emoji');
    const textEl  = $('q-text');

    emojiEl.style.opacity = '0';
    textEl.style.opacity  = '0';

    emojiEl.textContent = q.emoji;
    textEl.textContent  = q.q;

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            emojiEl.style.transition = 'opacity 0.4s ease';
            textEl.style.transition  = 'opacity 0.4s ease';
            emojiEl.style.opacity    = '1';
            textEl.style.opacity     = '1';
        });
    });

    // Render answer buttons
    const grid = $('answer-grid');
    grid.innerHTML = '';

    // Remove old reaction if any
    const oldReaction = document.querySelector('.reaction');
    if (oldReaction) oldReaction.remove();

    q.opts.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className   = 'ans-btn';
        btn.textContent = opt;
        btn.setAttribute('aria-label', opt);
        btn.addEventListener('click', () => onAnswer(i));
        grid.appendChild(btn);
    });
}

function onAnswer(optIndex) {
    const q        = QUESTIONS[qIndex];
    const reaction = q.fun[optIndex];

    // Disable all buttons immediately
    document.querySelectorAll('.ans-btn').forEach(b => b.disabled = true);

    // Show fun reaction
    const reactionEl = document.createElement('p');
    reactionEl.className   = 'reaction';
    reactionEl.textContent = reaction;
    $('answer-grid').insertAdjacentElement('afterend', reactionEl);

    setTimeout(() => {
        qIndex++;
        if (qIndex < QUESTIONS.length) {
            renderQuestion();
        } else {
            // All questions answered → show wishes
            showWishes();
        }
    }, 1100);
}

/* ──────────────────────────────────────────────────
   MUSIC
   ────────────────────────────────────────────────── */
function startMusic() {
    const music = $('bg-music');
    if (!music) return;
    music.volume = 0.55;
    music.play().catch(() => {
        // Auto-play blocked — will try again on next user interaction
        document.addEventListener('click', () => music.play(), { once: true });
    });
}

/* ──────────────────────────────────────────────────
   SECTION 3 — WISHES
   ────────────────────────────────────────────────── */
function showWishes() {
    wIndex = 0;
    showSection('s-wishes');
    renderWish();
}

function renderWish() {
    const total   = WISHES.length;
    $('wish-num').textContent = `✦  ${wIndex + 1}  of  ${total}  ✦`;

    const textEl = $('wish-text');
    textEl.style.opacity = '0';
    textEl.style.transform = 'translateY(12px)';

    // Allow line breaks written as \n and <em> tags
    const raw  = WISHES[wIndex];
    const html = raw.replace(/\n/g, '<br>');
    textEl.innerHTML = html;

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            textEl.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            textEl.style.opacity    = '1';
            textEl.style.transform  = 'translateY(0)';
        });
    });

    // Update button label
    $('btn-wish-next').textContent =
        wIndex < WISHES.length - 1 ? 'Next ✨' : 'See Something Special 📸';
}

$('btn-wish-next').addEventListener('click', () => {
    wIndex++;
    if (wIndex < WISHES.length) {
        renderWish();
    } else {
        showSection('s-memory-gate');
    }
});

/* ──────────────────────────────────────────────────
   SECTION 4 — MEMORY GATE
   ────────────────────────────────────────────────── */
$('btn-open-gallery').addEventListener('click', () => {
    gIndex = 0;
    updateGallery();
    showSection('s-gallery');
});

/* ──────────────────────────────────────────────────
   SECTION 5 — GALLERY
   ────────────────────────────────────────────────── */
const mediaItems = () => document.querySelectorAll('.media-wrap');

function updateGallery() {
    const items = mediaItems();
    const total = items.length;

    $('gallery-count').textContent = `${gIndex + 1}  /  ${total}`;
    $('btn-prev-photo').disabled   = gIndex === 0;
    $('btn-next-photo').textContent =
        gIndex < total - 1 ? 'Next →' : 'Finish 💖';
}

function goToMedia(newIndex, direction) {
    const items = mediaItems();
    const current = items[gIndex];
    const next    = items[newIndex];

    // Exit current
    current.classList.remove('active');
    current.classList.add('exit-left');

    // Prepare next
    next.style.transform = direction === 'next' ? 'translateX(40px)' : 'translateX(-40px)';
    next.style.opacity   = '0';

    requestAnimationFrame(() => {
        next.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
        next.style.opacity    = '1';
        next.style.transform  = 'translateX(0)';
        next.classList.add('active');
    });

    setTimeout(() => {
        current.classList.remove('exit-left');
        current.style.opacity   = '';
        current.style.transform = '';
    }, 560);

    gIndex = newIndex;
    updateGallery();
}

$('btn-next-photo').addEventListener('click', () => {
    const total = mediaItems().length;
    if (gIndex < total - 1) {
        goToMedia(gIndex + 1, 'next');
    } else {
        showFinal();
    }
});

$('btn-prev-photo').addEventListener('click', () => {
    if (gIndex > 0) goToMedia(gIndex - 1, 'prev');
});

/* ──────────────────────────────────────────────────
   SECTION 6 — FINAL THANK YOU
   ────────────────────────────────────────────────── */
function showFinal() {
    showSection('s-final');

    // Trigger title animation
    const title = $('final-title');
    title.classList.remove('animate');
    void title.offsetWidth; // force reflow
    title.classList.add('animate');

    // Confetti burst
    launchConfetti();
}

function launchConfetti() {
    const container = $('confetti');
    container.innerHTML = '';
    const COLOURS = ['#f472b6','#a855f7','#ec4899','#d946ef','#fbbf24','#fff'];

    for (let i = 0; i < 28; i++) {
        const cf = document.createElement('div');
        cf.className = 'cf';
        cf.style.background    = COLOURS[Math.floor(Math.random() * COLOURS.length)];
        cf.style.left          = (Math.random() * 180 - 90) + 'px';
        cf.style.animationDelay    = (Math.random() * 0.6) + 's';
        cf.style.animationDuration = (Math.random() * 0.8 + 1) + 's';
        cf.style.transform     = `rotate(${Math.random() * 360}deg)`;
        container.appendChild(cf);
    }

    // Second burst after 1.5s for extra magic
    setTimeout(launchConfetti, 2200);
}

/* ──────────────────────────────────────────────────
   SWIPE SUPPORT (gallery section)
   ────────────────────────────────────────────────── */
(function addSwipe() {
    let startX = 0;
    const frame = $('gallery-frame');

    frame.addEventListener('touchstart', e => {
        startX = e.touches[0].clientX;
    }, { passive: true });

    frame.addEventListener('touchend', e => {
        const delta = e.changedTouches[0].clientX - startX;
        if (Math.abs(delta) < 40) return;   // ignore small swipes
        if (delta < 0) $('btn-next-photo').click();
        else            $('btn-prev-photo').click();
    }, { passive: true });
})();
