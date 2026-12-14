// Mahalakshmi's birthday surprise — upgraded while preserving the original website.
const $ = (id) => document.getElementById(id);
const birthdayAudio = $("birthdayAudio");
const overlay = $("cinematicOverlay");
const scene = $("cinematicScene");
const continueButton = $("closeCinematic");
let musicPlaying = false;
let chapterIndex = 0;
let lyricTimer = null;
let celebrationTimers = [];

function setMusicState(playing) {
  musicPlaying = playing;
  $("soundToggle").classList.toggle("playing", playing);
  $("soundLabel").textContent = playing ? "Music on" : "Music off";
}
async function startMusic() {
  try {
    birthdayAudio.volume = 0.58;
    await birthdayAudio.play();
    setMusicState(true);
  } catch (error) {
    $("soundLabel").textContent = "Tap music";
  }
}
$("soundToggle").addEventListener("click", async () => {
  if (birthdayAudio.paused) await startMusic();
  else { birthdayAudio.pause(); setMusicState(false); }
});
birthdayAudio.addEventListener("play", () => setMusicState(true));
birthdayAudio.addEventListener("pause", () => setMusicState(false));

// Golden confetti, floating hearts and celebration bursts.
function burstConfetti(amount = 150) {
  const symbols = ["✦", "✧", "●", "♥", "✺", "❀"];
  const colors = ["#e8c77e", "#fff0c4", "#b98743", "#f5e6c5", "#d77b83"];
  for (let i = 0; i < amount; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti-bit";
    bit.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.top = `${-10 - Math.random() * 25}px`;
    bit.style.color = colors[i % colors.length];
    bit.style.fontSize = `${10 + Math.random() * 20}px`;
    bit.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    bit.style.animationDuration = `${3 + Math.random() * 3}s`;
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 6500);
  }
}
function heartExplosion(amount = 55) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = Math.random() > .25 ? "♥" : "✦";
    heart.style.left = `${45 + Math.random() * 10}vw`;
    heart.style.top = `${42 + Math.random() * 15}vh`;
    heart.style.setProperty("--x", `${-48 + Math.random() * 96}vw`);
    heart.style.setProperty("--y", `${-48 + Math.random() * 96}vh`);
    heart.style.setProperty("--spin", `${-220 + Math.random() * 440}deg`);
    heart.style.animationDelay = `${Math.random() * .35}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2600);
  }
}
function grandCelebration() {
  burstConfetti(220);
  heartExplosion(75);
  celebrationTimers.push(setTimeout(() => burstConfetti(130), 850));
  celebrationTimers.push(setTimeout(() => heartExplosion(45), 1250));
}
function clearCelebrationTimers() {
  celebrationTimers.forEach(clearTimeout);
  celebrationTimers = [];
}
function addCinematicSceneFX(sceneName) {
  scene.dataset.cinematicScene = sceneName;
  scene.classList.remove("cinema-take");
  void scene.offsetWidth;
  scene.classList.add("cinema-take");
  scene.querySelectorAll(".cinema-light-sweep,.cinema-lens-flare,.cinema-vignette").forEach(node => node.remove());
  ["cinema-vignette", "cinema-light-sweep", "cinema-lens-flare"].forEach(className => {
    const layer = document.createElement("div");
    layer.className = className;
    layer.setAttribute("aria-hidden", "true");
    scene.appendChild(layer);
  });
  overlay.classList.remove("cinema-transition");
  void overlay.offsetWidth;
  overlay.classList.add("cinema-transition");
  if (sceneName === "door" || sceneName === "gift") {
    burstConfetti(sceneName === "gift" ? 85 : 35);
  } else if (sceneName === "roses" || sceneName === "letter" || sceneName === "memories") {
    heartExplosion(sceneName === "memories" ? 18 : 30);
  } else if (sceneName === "cake" || sceneName === "kids" || sceneName === "finale") {
    grandCelebration();
  }
}

function makeCinematicStars() {
  const holder = $("cinematicStars");
  holder.innerHTML = "";
  for (let i = 0; i < 85; i++) {
    const star = document.createElement("i");
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    star.style.setProperty("--star-size", `${2 + Math.random() * 4}px`);
    holder.appendChild(star);
  }
}
const chapters = [
  {
    kicker: "SURPRISE 01 · A MAGICAL BEGINNING",
    title: "A world made just for you",
    subtitle: "Take a deep breath. A little world of surprises is waiting for you.",
    step: "Tap the golden door and discover what is waiting.",
    button: "Open the golden door",
    scene: "door"
  },
  {
    kicker: "SURPRISE 02 · BLOOMING FOR YOU",
    title: "A garden of love",
    subtitle: "If every flower could tell you how special you are, this garden would never stop blooming.",
    step: "Every rose is a little reminder of my love.",
    button: "Walk through our memories",
    scene: "roses"
  },
  {
    kicker: "SURPRISE 03 · OUR LITTLE WORLD",
    title: "Memories I treasure",
    subtitle: "Every smile, every moment, every photograph — my favourite place is wherever you are.",
    step: "Our story is my favourite story.",
    button: "Read my heart",
    scene: "memories"
  },
  {
    kicker: "SURPRISE 04 · WORDS FROM MY HEART",
    title: "My dearest Mahalakshmi",
    subtitle: "You made my life more colourful, peaceful and beautiful. I am endlessly happy to have you beside me.",
    step: "If I had a thousand chances, I would choose you every time. ❤️",
    button: "Open your gift",
    scene: "letter"
  },
  {
    kicker: "SURPRISE 05 · WRAPPED IN LOVE",
    title: "A little gift for my favourite person",
    subtitle: "May all the happiness you give to others return to you a thousand times.",
    step: "Something special is waiting inside...",
    button: "Let's celebrate with cake",
    scene: "gift"
  },
  {
    kicker: "SURPRISE 06 · A SWEET LITTLE MOMENT",
    title: "Make a wish, my love!",
    subtitle: "Make a wish, then cut into this sweet little surprise.",
    step: "Make a wish and tap all five candles.",
    button: "Waiting for your wish...",
    scene: "cake"
  },
  {
    kicker: "SURPRISE 07 · THE CELEBRATION",
    title: "Everybody is celebrating you!",
    subtitle: "Our little party guests have a special song for you.",
    step: "Listen with your eyes — the birthday lyrics are appearing one by one!",
    button: "Continue to the grand finale",
    scene: "kids"
  },
  {
    kicker: "THE GRAND FINALE · ALWAYS AND FOREVER",
    title: "Happy Birthday, Mahalakshmi!",
    subtitle: "Today, tomorrow and always — I choose you.",
    step: "Forever is not enough with you. I love you! ❤️",
    button: "Celebrate our forever",
    scene: "finale"
  }
];

function setContinue(label, enabled = true) {
  continueButton.innerHTML = `${label} <span>♥</span>`;
  continueButton.disabled = !enabled;
}
function renderChapter(index) {
  clearInterval(lyricTimer);
  chapterIndex = index;
  const chapter = chapters[index];
  overlay.classList.remove("chapter-door", "chapter-roses", "chapter-letter", "chapter-gift", "chapter-fireworks", "finale-mode");
  overlay.classList.add(`chapter-${chapter.scene}`);
  if (chapter.scene === "finale") overlay.classList.add("finale-mode");

  $("cinematicKicker").textContent = chapter.kicker;
  $("cinematicTitle").textContent = chapter.title;
  $("cinematicSubtitle").textContent = chapter.subtitle;
  $("cinematicStep").textContent = chapter.step;
  scene.classList.remove("scene-pop");
  void scene.offsetWidth;
  scene.classList.add("scene-pop");
  makeCinematicStars();

  if (chapter.scene === "door") {
    scene.innerHTML = `<button class="scene-door scene-action" id="openSceneDoor"><span>M</span><br>OPEN</button>`;
    setContinue(chapter.button, false);
    $("openSceneDoor").addEventListener("click", () => {
      $("openSceneDoor").classList.add("door-opened");
      $("openSceneDoor").style.transform = "perspective(700px) rotateY(-65deg)";
      $("cinematicStep").textContent = "A golden world of surprises is opening for you... ✨";
      setContinue("Step into the magic");
      heartExplosion(25);
    });
  } else if (chapter.scene === "roses") {
    scene.innerHTML = `<div class="scene-roses">🌹　🌹　🌹</div><div class="scene-memory">A thousand roses for a thousand reasons to smile.<span class="memory-hearts">♥　♡　♥</span></div>`;
    setContinue(chapter.button);
    heartExplosion(22);
  } else if (chapter.scene === "memories") {
    scene.innerHTML = `<div class="scene-memory">Our memories, our laughter, our forever.<span class="memory-hearts">♡　♥　♡</span><div class="scene-letter-copy">Your photos are waiting in the memories gallery on the page. Add your favourite pictures there and they will be part of this celebration.</div></div>`;
    setContinue(chapter.button);
  } else if (chapter.scene === "letter") {
    scene.innerHTML = `<div class="scene-letter">💌</div><div class="scene-letter-copy">You are my best friend, my strength, my comfort and my favourite person. Thank you for making my world brighter just by being in it. I love you, Mahalakshmi. ❤️</div>`;
    setContinue(chapter.button);
    heartExplosion(28);
  } else if (chapter.scene === "gift") {
    scene.innerHTML = `<div class="scene-gift" id="surpriseGift">🎁</div><p class="scene-memory">A gift filled with hugs, kisses and endless love.</p>`;
    $("surpriseGift").addEventListener("click", () => {
      $("surpriseGift").textContent = "💝";
      $("cinematicStep").textContent = "Surprise! My greatest gift is having you in my life. ❤️";
      heartExplosion(35);
    });
    setContinue(chapter.button);
    burstConfetti(65);
  } else if (chapter.scene === "cake") {
    scene.innerHTML = `<div class="scene-cake-wrap"><div class="scene-cake"><div class="scene-candle-row">${Array.from({length:5},(_,i)=>`<button class="scene-candle" aria-label="Blow out candle ${i+1}"></button>`).join("")}</div><div class="scene-cake-top">Mahalakshmi ♥</div><div class="scene-cake-base"></div><span class="scene-knife">🔪</span></div><p class="scene-cut" id="sceneCakeStatus">5 candles are glowing. Tap them to blow them out.</p><button class="scene-action" id="sceneCutCake" disabled>Cut the cake</button></div>`;
    let remaining = 5;
    document.querySelectorAll(".scene-candle").forEach(candle => candle.addEventListener("click", () => {
      if (!candle.classList.contains("off")) {
        candle.classList.add("off");
        remaining--;
        $("sceneCakeStatus").textContent = remaining ? `${remaining} candle${remaining===1?"":"s"} still glowing. Keep going!` : "Wish sent to the universe! Now cut your cake. ❤️";
        if (remaining === 0) $("sceneCutCake").disabled = false;
      }
    }));
    $("sceneCutCake").addEventListener("click", () => {
      $("sceneCakeStatus").textContent = "Cake cut! May your year be as sweet as this moment. 🎂";
      $("sceneCakeStatus").classList.add("scene-memory");
      $("sceneCutCake").textContent = "Cake successfully cut ✓";
      $("sceneCutCake").disabled = true;
      scene.querySelector(".scene-cake").classList.add("cake-cut");
      setContinue("Let the birthday party begin!");
      burstConfetti(100);
      heartExplosion(30);
    });
    setContinue("Waiting for your wish...", false);
  } else if (chapter.scene === "kids") {
    const lyrics = [
      "Happy birthday to you...",
      "Happy birthday to you...",
      "Happy birthday dear Mahalakshmi...",
      "Happy birthday to you! 🎂"
    ];
    scene.innerHTML = `<div class="scene-kids"><span>👧</span><span>👦</span><span>👧</span><span>👦</span><span>👧</span></div><div class="scene-lyric-note">🎶 OUR LITTLE PARTY GUESTS ARE SINGING 🎶</div><div class="scene-lyrics" id="sceneLyrics">${lyrics[0]}</div><div class="scene-kids"><span>🎈</span><span>👏</span><span>🎉</span><span>👏</span><span>🎈</span></div>`;
    setContinue("The song is starting...", false);
    let line = 0;
    lyricTimer = setInterval(() => {
      line++;
      if (line < lyrics.length) {
        $("sceneLyrics").textContent = lyrics[line];
        $("sceneLyrics").style.animation = "none";
        void $("sceneLyrics").offsetWidth;
        $("sceneLyrics").style.animation = "";
      } else {
        clearInterval(lyricTimer);
        $("cinematicStep").textContent = "A very happy birthday to you, Mahalakshmi! 🎉";
        setContinue(chapter.button);
        grandCelebration();
      }
    }, 2200);
  } else if (chapter.scene === "finale") {
    scene.innerHTML = `<div class="scene-name">HAPPY BIRTHDAY<br>MAHALAKSHMI ❤️</div><div class="scene-fireworks">✦　✧　✦　✧　✦</div><p class="scene-finale-copy">Forever is not enough with you.<br>I love you, today and always. ∞</p>`;
    setContinue("Celebrate our forever");
    grandCelebration();
    celebrationTimers.push(setTimeout(grandCelebration, 1700));
  }
  addCinematicSceneFX(chapter.scene);
}
function showCinematic() {
  clearCelebrationTimers();
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  renderChapter(0);
}
function hideCinematic() {
  clearInterval(lyricTimer);
  clearCelebrationTimers();
  overlay.classList.remove("show", "finale-mode", "chapter-door", "chapter-roses", "chapter-letter", "chapter-gift", "chapter-fireworks");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}
$("startSurprise").addEventListener("click", async () => {
  await startMusic();
  showCinematic();
});
$("grandFinale").addEventListener("click", () => {
  showCinematic();
  renderChapter(chapters.length - 1);
});
let finalRevealSeen = false;
continueButton.addEventListener("click", () => {
  if (continueButton.disabled) return;
  if (chapterIndex < chapters.length - 1) {
    renderChapter(chapterIndex + 1);
  } else if (!finalRevealSeen) {
    finalRevealSeen = true;
    grandCelebration();
    $("cinematicStep").textContent = "I love you, Mahalakshmi — today, tomorrow and always. ❤️";
    continueButton.textContent = "Finish the surprise ✨";
  } else {
    hideCinematic();
    document.body.classList.remove("mystery-mode");
  }
});
// Keep the mystery sequence focused: it can only be closed after the grand reveal.
overlay.addEventListener("click", event => {
  if (event.target === overlay && chapterIndex === chapters.length - 1 && finalRevealSeen) {
    hideCinematic();
    document.body.classList.remove("mystery-mode");
  }
});
window.addEventListener("keydown", event => {
  if (event.key === "Escape" && overlay.classList.contains("show") && chapterIndex === chapters.length - 1 && finalRevealSeen) {
    hideCinematic();
    document.body.classList.remove("mystery-mode");
  }
});

// Existing cake: candles can be tapped out, then the cake can be cut.
const candles = [...document.querySelectorAll(".flame")];
candles.forEach(candle => candle.addEventListener("click", () => {
  candle.classList.toggle("off");
  const remaining = candles.filter(c => !c.classList.contains("off")).length;
  $("wishMessage").textContent = remaining
    ? `${remaining} candle${remaining === 1 ? "" : "s"} still glowing. Keep going! ✨`
    : "Wish sent to the universe. May it come true, Mahalakshmi! ♥";
  if (!remaining) grandCelebration();
}));
$("wishButton").addEventListener("click", () => {
  grandCelebration();
  $("wishMessage").textContent = "A shower of wishes, hugs and happiness for you! ♥";
});
$("cakeCutButton").addEventListener("click", () => {
  document.querySelector(".cake-wrap").classList.add("cake-cut");
  $("cutMessage").textContent = "Cake cut! Wishing you a year as sweet and beautiful as you. 🎂";
  burstConfetti(100);
  heartExplosion(25);
});

// Photo gallery lightbox: the original photo paths remain unchanged.
document.querySelectorAll(".photo-card .photo-img").forEach(img => {
  img.addEventListener("click", () => {
    if (!img.src || img.src.endsWith("/")) return;
    $("lightboxImage").src = img.src;
    $("photoLightbox").classList.add("show");
    $("photoLightbox").setAttribute("aria-hidden", "false");
    heartExplosion(18);
  });
});
function closeLightbox() {
  $("photoLightbox").classList.remove("show");
  $("photoLightbox").setAttribute("aria-hidden", "true");
}
$("lightboxClose").addEventListener("click", closeLightbox);
$("photoLightbox").addEventListener("click", e => { if (e.target === $("photoLightbox")) closeLightbox(); });

// Gold particles in the background.
const canvas = $("particles"), ctx = canvas.getContext("2d");
let particles = [];
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({ length: Math.min(65, Math.floor(innerWidth / 17)) }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 1.7 + .35, speed: Math.random() * .35 + .08,
    alpha: Math.random() * .5 + .12, phase: Math.random() * 6
  }));
}
function animateParticles() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles.forEach(p => {
    p.y -= p.speed; p.phase += .018;
    if (p.y < -5) { p.y = innerHeight + 5; p.x = Math.random() * innerWidth; }
    ctx.beginPath();
    ctx.arc(p.x + Math.sin(p.phase) * 5, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(230, 195, 125, ${p.alpha * (.65 + Math.sin(p.phase) * .35)})`;
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateParticles();

// Floating hearts throughout the page.
const heartSymbols = ["♥", "♡", "✧"];
function releaseHeart() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const heart = document.createElement("span");
  heart.className = "heart-particle";
  heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  heart.style.left = `${5 + Math.random() * 90}vw`;
  heart.style.fontSize = `${12 + Math.random() * 17}px`;
  heart.style.setProperty("--duration", `${6 + Math.random() * 5}s`);
  heart.style.setProperty("--drift", `${-45 + Math.random() * 90}px`);
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 11500);
}
setInterval(releaseHeart, 1150);

// Replay returns to the beginning. Birthday wish remains visible; no countdown.
$("replay").addEventListener("click", () => {
  continueButton.onclick = null;
  hideCinematic();
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelectorAll(".reveal").forEach(el => el.classList.remove("visible"));
  setTimeout(() => document.querySelectorAll(".hero .reveal").forEach(el => el.classList.add("visible")), 450);
});
