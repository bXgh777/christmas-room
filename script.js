// ==================== 1. YOUR 10-PERSON GUEST LIST ====================
const GUEST_LIST = {
  "puchun": {
    displayName: "Puuchun",
    voiceAudio: "audio/puchun.mp3",
    letter: `Merry Christmas to my lovely sister!

Huh, what a year it has been! As days pass, I realise I'm so grateful and lucky to call you sister for life. Thank you for being my rock and safe space. I've waited for this era where we see each other grow, thrive and navigate through every highs, lows and plateaus of life. I hope this Christmas and the year ahead brings you every lovely thing you pray for. I'm always, ALWAYS, rooting for ya. You'll always be my sweeeet little baby puchun. Love you with all my smacked butt!`
  },
  "poopu": {
    displayName: "Pooooopuuu",
    voiceAudio: "audio/poopu.mp3",
    letter: `Merry Christmas to the most amazing person in my life!

Huh! What a year it has been. It was all a rollercoaster of emotions, experiences and growth. Whatever it was and whoever I've become, I couldn't have done it without you being my cornerstone. I'm in awe of how you carried us through the most demanding, harsh and treacherous seasons of this year. 
As I've always said, I'm so glad I love you. 
I love you for all that you are, and all that you will be. I promise to always be your safe space, your cheerleader, your confidante and your partner in crime. For all the gloomy and sour moments, thank you for being my sunshine and my rainbow. 
I hope this Christmas and the year ahead brings you every lovely thing you pray for. I love you. I want to laugh a little more with you, cry a little more with you, and grow a little more with you. I love you. Always and forever.`
  },
  "bivu": {
    displayName: "Bivu",
    voiceAudio: "audio/bivu.mp3",
    letter: `Merry Christmas!

Huh! What a year it has been. Thank you for being there through it all. For all the crazy laughs at the middle of the night and the random deep conversations, I am grateful to have you as a friend. 
I hope this Christmas and the year ahead brings you every lovely thing you wish for. May we keep sharing our extravagant ideas and ideologies as horror stories! Here's to more laughter, more judgemental gossips, more chai and more memories together. 
Always rooting for you!! May you be blessed with all the love, laughter, happiness and peace.`
  },
  "govo": {
    displayName: "Gourav",
    voiceAudio: "audio/gourav.mp3",
    letter: `Merry Christmas!

Hi...So, thank you for bridging the impossible this year. Thank you for taking a chance in fixing things, I know it came from a corner of "Whatever the consequences are, atleast I don't wanna regret not trying", and I am grateful for that. I appreciate you for coming clean and being honest, since I know it might have taken a lot of strength to double down on that. 
Despite all the chaos and confused triggers, I want you to know that I am grateful for the moments we shared and I'm glad we got to know each other better. I was, am, will always be grateful to have you as a friend.
I love to keep anything but the heavy feelings for long, so I hope we can talk about anything bothering at any times and clear the air. May this Christmas and the year ahead bring you every lovely thing you wish for. Go bigger and better. You deserve it, Gourav. You've all the strength for it. 
Always rooting for you, and all my best wishes! `
  },
  "shaan": {
    displayName: "Shaan",
    voiceAudio: "audio/shaan.mp3",
    letter: `Merry Christmas!

Huh! What a year it has been. Thank you for being there through it all. I'm so glad I finally got to share both my highest of highs and the lowest of lows with you as a witness and a friend. 
If there's anything I'd shout out to the world it's that how grateful I am to have met you while being at rock bottom and how much I've reincarnated into a better version of myself with your support and love. 
I hope this Christmas and the year ahead brings you every lovely thing you wish for. May we get to hang out more often, till distance allows. Here's to more laughter, happy memories and chit-chats. Always rooting for you!! May you be blessed with all the love, laughter, happiness and peace.
Go bigger and better. You deserve it, Shaan. You've all the strength for it. Thank you for always being my safe space and my cheerleader. `
  },
  "abhishta": {
    displayName: "Abhishta",
    voiceAudio: "audio/abhishta.mp3",
    letter: `Merry Christmas!

I had always believed but never imagined that I would walk into random rooms and find the most beautiful souls. I am so so grateful to have met you!
Even if we haven't met and don't get to talk much, I hope you know that I am always rooting for you and wishing you the best in life. May this Christmas bring you every beautiful thing you wish for and may the year ahead be filled with love, laughter and happiness.
I love you with all my heart and I can't wait to meet you! Xoxo`
  },
  "puru": {
    displayName: "Puru",
    voiceAudio: "audio/puru.mp3",
    letter: `Merry Christmas!

Puruuuu my love, my honeypie, my sweet twin-flame... I am so so grateful to call you my partner in crime. I hope we get to make more memories together, laugh a little more, cry a little more and grow a little more. I love you for all that you are, and all that you will be. 
I promise to always be your Aditya no matter what! We're written in the STARS (lol). I hope this Christmas and the year ahead brings you every lovely thing you pray for. And I pray we get to have our trip under the belt, pretty pretty soon. Thank you for always rooting for me. I love you. Always and forever.`
  },
  "mummum": {
    displayName: "Mummum",
    voiceAudio: "audio/mummum.mp3",
    letter: `Merry Christmas!

Helu Mummum! Huh! What a year it has been. Thank you for always keeping up with my shenanigans and trying to understand me. I've come a long way, it was tough not going to lie and with everything on this journey, it does get overwehlming at times. 
It'll be a bit rough these years due to all the changes, transitions and me trying to figure out my place in this world. All I ever want to do is gift a lot of gifts to all I love and care for. 
I hope this Christmas and the year ahead brings us every lovely thing we wish for. May we be blessed with all the love, laughter, happiness and peace. May we keep sharing our extravagant ideas and ideologies as tea-time stories! I love you with all my heart! I'll try to make as much time as possible for you, so that we can hang out or have our tea-time gossip sessions.
Black car coming soon!!! `
  },
  "krisanu": {
    displayName: "Krisanu",
    voiceAudio: "audio/krisanu.mp3",
    letter: `Merry Christmas!

Huh! What a year it has been. Looking back at it, you know it, I know it, there were so many moments important to me, where I just couldn't have been blessed with a better guide, friend and mentor than you. I am so grateful to have met you and I hope this Christmas and the year ahead brings you every lovely thing you wish for. 
Here's to more laughter, more judgemental gossips, more chai and more memories together. Always rooting for you!! `
  },
  "punyashree": {
    displayName: "Punyashree",
    voiceAudio: "audio/punyashree.mp3",
    letter: `Merry Christmas!

Huh! What a year it has been. There were so many moments important to me, filled with lopsided crisis where I just couldn't have been blessed with a better friend than you. Thank you for always being there and rooting for me. Every ideas came into fruitive executioning because of your support and love. I am so grateful to have met you the first day I walked into the room and I hope this Christmas and the year ahead brings you every lovely thing you wish for.
Here's to more laughter, more judgemental gossips, more chai and more memories together. I love you baby girl! Always cheering for you!! `
  }

  // Added all 10 guests here!
};

// ==================== 2. DOM ELEMENTS & AUDIO ====================
const bgMusic = document.getElementById("bg-music");
const voiceAudio = document.getElementById("voiceover-audio");
const musicToggle = document.getElementById("music-toggle");

const viewLogin = document.getElementById("view-login");
const viewLetter = document.getElementById("view-letter");
const viewTree = document.getElementById("view-tree");

const scenePage2 = document.getElementById("scene-page-2");
const scenePage3 = document.getElementById("scene-page-3");

const loginForm = document.getElementById("login-form");
const nameInput = document.getElementById("guest-name-input");
const loginError = document.getElementById("login-error");

const brassKey = document.getElementById("brass-key");
const treasureBox = document.getElementById("treasure-box");
const santaAnnouncement = document.getElementById("santa-announcement");
const guestDisplayName = document.getElementById("guest-display-name");

const openEnvelopeBtn = document.getElementById("open-envelope-btn");
const treasureStage = document.getElementById("treasure-stage");
const letterStage = document.getElementById("letter-stage");
const letterGreeting = document.getElementById("letter-greeting");
const letterBody = document.getElementById("letter-body");
const replayVoiceBtn = document.getElementById("replay-voice-btn");
const voiceStatus = document.getElementById("voice-status");
const toTreeBtn = document.getElementById("to-tree-btn");

const ornamentForm = document.getElementById("ornament-form");
const memoryInput = document.getElementById("memory-input");
const worldMsgInput = document.getElementById("world-msg-input");
const guestOrnament = document.getElementById("guest-ornament");
const ornamentContent = document.getElementById("ornament-content");
const treeStatus = document.getElementById("tree-status");
const formGuestName = document.getElementById("form-guest-name");

let currentGuest = null;
let musicPlaying = false;

// ==================== 3. BACKGROUND MUSIC & DUCKING ====================
function startBgMusic() {
  bgMusic.volume = 0.22;
  bgMusic.play().then(() => {
    musicPlaying = true;
    musicToggle.textContent = "🔔 Music: On";
  }).catch(() => {
    musicToggle.textContent = "🔕 Tap for Music";
  });
}

musicToggle.addEventListener("click", () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicPlaying = false;
    musicToggle.textContent = "🔕 Music: Off";
  } else {
    startBgMusic();
  }
});

voiceAudio.addEventListener("play", () => {
  bgMusic.volume = 0.06;
  voiceStatus.textContent = "🎙️ Listening to voiceover...";
});

voiceAudio.addEventListener("ended", () => {
  bgMusic.volume = 0.22;
  voiceStatus.textContent = "Voiceover finished";
});

// ==================== 4. PAGE 1 -> PAGE 2 (SNOWY SKY + SANTA SLEIGH) ====================
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = nameInput.value.trim().toLowerCase();

  if (GUEST_LIST[entered]) {
    currentGuest = GUEST_LIST[entered];
    loginError.textContent = "";
    startBgMusic();

    // Switch Background to Page 2
    document.body.className = "bg-page-2";
    scenePage2.classList.remove("hidden");

    // Switch View to Page 2
    viewLogin.classList.remove("active");
    viewLogin.classList.add("hidden");
    viewLetter.classList.remove("hidden");
    viewLetter.classList.add("active");

    guestDisplayName.textContent = currentGuest.displayName;
    formGuestName.value = currentGuest.displayName;

    setTimeout(() => brassKey.classList.add("unlocking"), 400);
    setTimeout(() => treasureBox.classList.add("open"), 1300);
    setTimeout(() => {
      santaAnnouncement.classList.remove("hidden-soft");
      santaAnnouncement.classList.add("revealed");
       // Play Santa / envelope chime while briefly softening jingle bells
      const santaSfx = document.getElementById("santa-sfx");
      if (santaSfx) {
        bgMusic.volume = 0.08;
        santaSfx.play().catch(() => {});
        santaSfx.onended = () => { bgMusic.volume = 0.22; };
      }
    }, 1900);

  } else {
    loginError.textContent = "🧝‍♂️ Hmm, the elves don't see that name on Santa's list! Try your first name or nickname.";
    nameInput.classList.remove("shake");
    void nameInput.offsetWidth;
    nameInput.classList.add("shake");
  }
});

// ==================== 5. ENVELOPE OPEN & VOICEOVER ====================
openEnvelopeBtn.addEventListener("click", () => {
  treasureStage.style.display = "none";
  letterStage.classList.remove("hidden");

  letterGreeting.textContent = `Dearest ${currentGuest.displayName},`;
  letterBody.textContent = currentGuest.letter;

  voiceAudio.src = currentGuest.voiceAudio;
  voiceAudio.play().catch(() => {
    voiceStatus.textContent = "Tap to listen";
  });
});

replayVoiceBtn.addEventListener("click", () => {
  voiceAudio.currentTime = 0;
  voiceAudio.play();
});
// ==================== 6. PERSISTENT SHARED ORNAMENT COUNTER (ALL GUESTS) ====================
const ornamentCountEl = document.getElementById("ornament-count");
const ornamentsLayer = document.getElementById("ornaments-layer");
const interactiveTree = document.getElementById("interactive-tree");

// IMPORTANT: Change "christmas-room-2026-unique" to a custom name just for your site
const NAMESPACE = "christmas-room-2026-unique";
const KEY = "ornaments";
const API_BASE = `https://counterapi.dev{NAMESPACE}/${KEY}`;

const BRANCH_SPOTS = [
  { top: "24%", left: "48%" }, { top: "33%", left: "38%" },
  { top: "35%", left: "58%" }, { top: "45%", left: "31%" },
  { top: "47%", left: "49%" }, { top: "44%", left: "65%" },
  { top: "58%", left: "26%" }, { top: "60%", left: "43%" },
  { top: "59%", left: "61%" }, { top: "70%", left: "34%" },
  { top: "71%", left: "54%" }, { top: "68%", left: "70%" }
];
const BAUBLE_STYLES = ["bauble-red", "bauble-gold", "bauble-blue"];
const BAUBLE_ICONS = ["🎁", "✨", "❄️", "🔔"];

function renderSealedOrnaments(totalCount) {
  const safeCount = Math.max(0, Number(totalCount) || 0);
  ornamentCountEl.textContent = safeCount;
  localStorage.setItem("cached_ornament_count", safeCount);
  ornamentsLayer.innerHTML = "";

  const visibleCount = Math.min(safeCount, BRANCH_SPOTS.length);
  for (let i = 0; i < visibleCount; i++) {
    const spot = BRANCH_SPOTS[i];
    const colorClass = BAUBLE_STYLES[i % BAUBLE_STYLES.length];
    const icon = BAUBLE_ICONS[i % BAUBLE_ICONS.length];

    const item = document.createElement("div");
    item.className = "sealed-ornament";
    item.style.top = spot.top;
    item.style.left = spot.left;
    item.innerHTML = `<div class="hook"></div><div class="bauble ${colorClass}">${icon}</div>`;
    ornamentsLayer.appendChild(item);
  }
}

// Fetch the global count shared across all visitors
async function loadSharedOrnamentCount() {
  // Show cached count immediately while fetching the latest global number
  const cached = localStorage.getItem("cached_ornament_count");
  if (cached) renderSealedOrnaments(cached);

  try {
    const res = await fetch(API_BASE);
    if (res.ok) {
      const data = await res.json();
      renderSealedOrnaments(data.count || 0);
    } else if (res.status === 404 || res.status === 400) {
      // Key doesn't exist yet on the server (0 ornaments so far)
      renderSealedOrnaments(0);
    }
  } catch (err) {
    console.warn("Could not reach counter server, using cached value.");
  }
}

// Load the global count right when the site opens AND when entering Page 3
loadSharedOrnamentCount();

toTreeBtn.addEventListener("click", () => {
  voiceAudio.pause();
  bgMusic.volume = 0.22;

  document.body.className = "bg-page-3";
  scenePage2.classList.add("hidden");
  scenePage3.classList.remove("hidden");

  viewLetter.classList.remove("active");
  viewLetter.classList.add("hidden");
  viewTree.classList.remove("hidden");
  viewTree.classList.add("active");

  loadSharedOrnamentCount();
});

ornamentForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const memoryText = memoryInput.value.trim();
  const worldText = worldMsgInput.value.trim();

  if (!memoryText && !worldText) {
    treeStatus.textContent = "✨ Write a memory or a wish before hanging your ornament!";
    return;
  }

  const hangBtn = document.getElementById("hang-btn");
  hangBtn.disabled = true;
  hangBtn.textContent = "Hanging ornament...";

  // Trigger tree sway
  interactiveTree.classList.remove("tree-wobble");
  void interactiveTree.offsetWidth;
  interactiveTree.classList.add("tree-wobble");

  // 1. Permanently increment the global shared counter (+1)
  try {
    const countRes = await fetch(`${API_BASE}/up`);
    if (countRes.ok) {
      const countData = await countRes.json();
      renderSealedOrnaments(countData.count);
    }
  } catch (err) {
    renderSealedOrnaments((Number(ornamentCountEl.textContent) || 0) + 1);
  }

  // 2. Send the private note to your Formspree inbox
  try {
    const formData = new FormData(ornamentForm);
    const response = await fetch(ornamentForm.action, {
      method: "POST",
      body: formData,
      headers: { "Accept": "application/json" }
    });

    if (response.ok) {
      treeStatus.textContent = "🎁 Your sealed ornament is on the tree! Everyone can see the updated count.";
      hangBtn.textContent = "Ornament Hung ❤️";
      memoryInput.value = "";
      worldMsgInput.value = "";
    } else {
      treeStatus.textContent = "🎁 Ornament counted globally! (Remember to add your Formspree ID in index.html.)";
      hangBtn.disabled = false;
      hangBtn.textContent = "Hang on the Tree & Send ✨";
    }
  } catch {
    treeStatus.textContent = "🎁 Ornament counted globally!";
    hangBtn.disabled = false;
    hangBtn.textContent = "Hang on the Tree & Send ✨";
  }
});

// ==================== 7. GENTLE FALLING SNOWFLAKES ====================
function createSnowflakes() {
  const snowContainer = document.querySelector(".snow-container");
  const glyphs = ["❄", "❅", "❆", "•"];

  for (let i = 0; i < 38; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];

    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.fontSize = `${Math.random() * 12 + 8}px`;
    flake.style.animationDuration = `${Math.random() * 7 + 6}s, ${Math.random() * 3 + 2}s`;
    flake.style.animationDelay = `${Math.random() * -12}s, 0s`;

    snowContainer.appendChild(flake);
  }
}

createSnowflakes();
// ==================== 8. INTERACTIVE CHRISTMAS CAT (PAGE 3) ====================
const christmasCat = document.getElementById("christmas-cat");
const catBubble = document.getElementById("cat-bubble");
const catLines = [
  "Purrrr~ Merry Christmas! 🐾",
  "Meow! Nice wish on the tree! 🎄",
  "Warming my paws by the fire 🔥",
  "Santa brought extra treats! 🐟✨"
];

if (christmasCat) {
  christmasCat.addEventListener("click", () => {
    const line = catLines[Math.floor(Math.random() * catLines.length)];
    catBubble.textContent = line;
    catBubble.classList.remove("hidden");

    setTimeout(() => {
      catBubble.classList.add("hidden");
    }, 2600);
  });
}
// ==================== 8. INTERACTIVE 3D DRAG-TO-SPIN TREE ====================
const spinTree = document.getElementById("interactive-tree");

if (spinTree) {
  let isDragging = false;
  let startX = 0;
  let currentRotation = 0;

  const onStart = (clientX) => {
    isDragging = true;
    startX = clientX;
    spinTree.classList.add("is-dragging");
  };

  const onMove = (clientX) => {
    if (!isDragging) return;
    const deltaX = clientX - startX;
    startX = clientX;
    currentRotation += deltaX * 0.8;
    spinTree.style.transform = `rotateY(${currentRotation}deg)`;
  };

  const onEnd = () => {
    if (!isDragging) return;
    isDragging = false;
    spinTree.style.transform = "";
    spinTree.classList.remove("is-dragging");
  };

  // Mouse events (Desktop)
  spinTree.addEventListener("mousedown", (e) => onStart(e.clientX));
  window.addEventListener("mousemove", (e) => onMove(e.clientX));
  window.addEventListener("mouseup", onEnd);

  // Touch events (Mobile)
  spinTree.addEventListener("touchstart", (e) => onStart(e.touches[0].clientX), { passive: true });
  window.addEventListener("touchmove", (e) => onMove(e.touches[0].clientX), { passive: true });
  window.addEventListener("touchend", onEnd);
}

