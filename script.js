// const messages = [
//   {
//     quote: "My love, even the cruelest war could not silence the song your heart plays within mine.",
//     original: "My lord, the enemy is at our door. Are the ultimate so cruel they still interrupt our love?"
//   },
//   {
//     quote: "The heavens may take my soul, but they cannot take the memory of your lips.",
//     original: "You are my reason for being, Elisabetta."
//   },
//   {
//     quote: "Four hundred years I have waited — each dawn without you, another death.",
//     original: "Exactly? 400 years. That's pretty long."
//   },
//   {
//     quote: "You are the pulse that keeps eternity alive in my chest.",
//     original: "If he takes her life, he can take mine too."
//   },
//   {
//     quote: "When God denied me peace, He left me one blessing — your face in every dream.",
//     original: "Sometimes pure souls can be reincarnated. And my beloved was the purest of them all."
//   },
//   {
//     quote: "Love is not light or dark, heaven or hell. It is both. And I am lost within it.",
//     original: "Living without love is the worst disease of all, my friend."
//   },
//   {
//     quote: "If I must walk the world forever, let it be in search of your touch.",
//     original: "So, if I couldn't go to her, I had to find a way for her to come to me."
//   },
//   {
//     quote: "They call me cursed, but my only sin was loving you beyond life.",
//     original: "God denied me the right to die for centuries."
//   },
//   {
//     quote: "You once said: 'Take care of yourself, my prince.' But I cannot, not without you.",
//     original: "You said, take care of yourself, my prince. My king. My life. Because I cannot survive without you."
//   },
//   {
//     quote: "My beloved, when the moon bleeds, I still whisper your name into the night.",
//     original: "Heart. And your skin. In your soul. In your soul. You feel me, Elisabetta."
//   }
// ];


// ==========================
// Halloween SVGs
// ==========================
// const halloweenEmojis = ['🎃', '👻', '🦇', '🕷️', '🕸️', '💀', '⚰️', '🧛', '🌕', '🩸'];
// const halloweenEmojis = ['⍟', '☠', '†', '⚔', '⟰', '◈', '❖', '⚞', '◊', '⬢'];
const halloweenIcons = [
  'assets/pumpkin.png',
  'assets/ghost.png',
];

// ==========================
// Dracula-inspired quotes
// ==========================
const messages = [
  "You are my reason for being.",
  "My life has no purpose without you.",
  "If God takes your life, he can take mine too.",
  "But sometimes pure souls can be reincarnated. And you are the purest of them all.",
  "I would beg God to deny me the right to die, so I can wait for you for centuries.",
  "So I can find you in every lifetime, and love you there.",
  "From now, I am grateful for every moment I spend with you.",
  "Because I love you.",
  "And living without love is the worst disease of all.",
];

// ==========================
// DOM elements
// ==========================
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const messageArea = document.getElementById('message-area');
const bgMusic = document.getElementById('bg-music');

let index = 0;

// ==========================
// Show the current message with fade-in
// ==========================
function getRandomPosition() {
  const card = document.querySelector('.card');
  const cardRect = card.getBoundingClientRect();
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;
  const isLandscape = window.innerHeight < 600;
  
  // Add padding to ensure emojis don't go off screen
  const padding = isLandscape ? 60 : 100;
  
  if (isLandscape) {
    // In landscape mode, use corner positions
    const corners = [
      // Top left
      { x: padding, y: padding },
      // Top right
      { x: windowWidth - padding * 2, y: padding },
      // Bottom left
      { x: padding, y: windowHeight - padding * 2 },
      // Bottom right
      { x: windowWidth - padding * 2, y: windowHeight - padding * 2 }
    ];
    
    // Pick a random corner
    const corner = corners[Math.floor(Math.random() * corners.length)];
    return {
      x: corner.x + (Math.random() * padding - padding/2),
      y: corner.y + (Math.random() * padding - padding/2)
    };
  }
  
  // In portrait mode, use zones around the card
  const zones = [
    // Left side
    {
      x: [padding, cardRect.left - padding],
      y: [cardRect.top, cardRect.bottom]
    },
    // Right side
    {
      x: [cardRect.right + padding, windowWidth - padding],
      y: [cardRect.top, cardRect.bottom]
    },
    // Top
    {
      x: [cardRect.left, cardRect.right],
      y: [padding, cardRect.top - padding]
    },
    // Bottom
    {
      x: [cardRect.left, cardRect.right],
      y: [cardRect.bottom + padding, windowHeight - padding]
    }
  ];

  // Get a valid zone (ensure there's actually space for the emoji)
  const validZones = zones.filter(zone => 
    zone.x[1] - zone.x[0] > padding && 
    zone.y[1] - zone.y[0] > padding
  );
  
  const zone = validZones[Math.floor(Math.random() * validZones.length)];
  
  if (!zone) {
    // Fallback if no valid zones (shouldn't happen but just in case)
    return {
      x: windowWidth / 2,
      y: windowHeight - padding * 2
    };
  }
  
  return {
    x: Math.random() * (zone.x[1] - zone.x[0]) + zone.x[0],
    y: Math.random() * (zone.y[1] - zone.y[0]) + zone.y[0]
  };
}

// Create emoji container if it doesn't exist
function ensureEmojiContainer() {
  let container = document.getElementById('emoji-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'emoji-container';
    document.body.appendChild(container);
  }
  return container;
}

function createHintBubble(emoji) {
  const hint = document.createElement('div');
  hint.className = 'hint-bubble';
  
  // Check if device is mobile
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  hint.textContent = isMobile ? 'Tap me!' : 'Click me!';
  
  // Position hint above emoji
  hint.style.bottom = '120%';
  hint.style.left = '50%';
  hint.style.transform = 'translateX(-50%)';
  
  emoji.appendChild(hint);
}

function createFloatingEmoji() {
  const emoji = document.createElement('div');
  emoji.className = 'halloween-emoji';
  
  // Create img element for SVG
  const img = document.createElement('img');
  img.src = halloweenIcons[index % halloweenIcons.length];
  img.alt = 'Halloween Icon';
  
  emoji.appendChild(img);
  ensureEmojiContainer().appendChild(emoji);
  
  // Add hint bubble after a delay if it's the first emoji
  if (index === 0) {
    setTimeout(() => {
      if (!emoji.isConnected) return; // Don't add hint if emoji was already clicked
      createHintBubble(emoji);
    }, 3000); // Show hint after 3 seconds
  }

  // Force a reflow to ensure the initial state is applied
  emoji.offsetHeight;

  const pos = getRandomPosition();
  emoji.style.setProperty('--target-x', `${pos.x}px`);
  emoji.style.setProperty('--target-y', `${pos.y}px`);
  
  // Set initial opacity to 0
  emoji.style.opacity = '0';
  
  // Force another reflow
  emoji.offsetHeight;
  
  // Start the initial float-in animation
  emoji.style.animation = 'floatIn 1.5s forwards ease-out';
  
  // After float-in, start the continuous floating animation
  setTimeout(() => {
    emoji.style.opacity = '1';
    emoji.style.animation = 'floatUpDown 3s ease-in-out infinite';
  }, 1500);
  
  emoji.addEventListener('click', () => {
    const cardRect = document.querySelector('.card').getBoundingClientRect();
    const centerX = cardRect.left + cardRect.width / 2;
    const centerY = cardRect.top + cardRect.height / 2;
    
    // Calculate relative positions for the animation
    const currentX = parseFloat(getComputedStyle(emoji).getPropertyValue('--target-x'));
    const currentY = parseFloat(getComputedStyle(emoji).getPropertyValue('--target-y'));
    
    emoji.style.setProperty('--start-x', `${currentX}px`);
    emoji.style.setProperty('--start-y', `${currentY}px`);
    emoji.style.setProperty('--end-x', `${centerX}px`);
    emoji.style.setProperty('--end-y', `${centerY}px`);
    
    emoji.style.animation = 'flyToCenter 1s forwards ease-in-out';
    
    setTimeout(() => {
      emoji.remove();
      showMessage();
      if (index <= messages.length) {
        createFloatingEmoji();
      }
    }, 1000);
  });
}

function resetLetter() {
  index = 0;
  messageArea.style.opacity = '0';
  setTimeout(() => {
    messageArea.innerHTML = '';
    messageArea.style.opacity = '1';
    createFloatingEmoji();
  }, 1000);
}

function showMessage() {
  if (index >= messages.length) {
    messageArea.innerHTML = `
      <span class="final-message">Love never dies, only waits...</span>
      <div class="signature">
        <span class="signature-text">With eternal love,</span>
        <span class="signature-name">Peter</span>
      </div>
      <button id="restart-btn" class="fade-in-delayed">Read it again</button>
    `;
    nextBtn.style.display = 'none';

    // Add event listener to the new button
    setTimeout(() => {
      const restartBtn = document.getElementById('restart-btn');
      restartBtn.addEventListener('click', resetLetter);
    }, 0);
    
    if (index == messages.length)
        index++;

    return;
  }

  const message = messages[index];
  messageArea.innerHTML = `<span class="fade-message">${message}</span>`;
  index++;
}

// ==========================
// Music fade-in helper
// ==========================
function fadeInAudio(audio, targetVolume = 0.3, step = 0.02, interval = 100) {
  audio.volume = 0;
  audio.play().catch(() => console.log("Autoplay blocked until user interacts"));
  const fade = setInterval(() => {
    if (audio.volume < targetVolume) {
      audio.volume = Math.min(targetVolume, audio.volume + step);
    } else {
      clearInterval(fade);
    }
  }, interval);
}

// ==========================
// Start button click
// ==========================
function updateTitle() {
  const title = document.getElementById('title');
  title.style.opacity = '0';
  setTimeout(() => {
    title.textContent = 'Dear Fanni';
    title.style.fontFamily = 'UnifrakturMaguntia, cursive';
    title.style.fontSize = '3em';
    title.style.opacity = '1';
    title.style.transition = 'opacity 2s ease';
  }, 1000);
}

startBtn.addEventListener('click', () => {
  // Play music
  fadeInAudio(bgMusic);

  // Hide start button
  startBtn.style.display = 'none';
  messageArea.style.display = 'block';

  // Update the title
  updateTitle();

  // Wait a short moment before creating the emoji
  setTimeout(() => {
    createFloatingEmoji();
  }, 100);
});

// ==========================
// Next button click
// ==========================
nextBtn.addEventListener('click', showMessage);

// ==========================
// Optional: Allow Enter key to go next
// ==========================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !startBtn.classList.contains('hidden')) {
    startBtn.click();
  } else if (e.key === 'Enter' && !nextBtn.classList.contains('hidden')) {
    showMessage();
  }
});
