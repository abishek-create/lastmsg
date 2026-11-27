/**
 * Secret Birthday Gift - Pure Vanilla JavaScript (ES6+)
 * Multi-Stage Theatrical Birthday Surprise Application
 */

// ==========================================================================
// CONFIGURATION CONSTANTS (Customized for Jeni & Abishek)
// ==========================================================================
export const TARGET_PASSCODE = "0902"; // September 2nd (0902) or 2027
export const VALID_PASSCODES = ["0902", "2027", "2006", "2001"];
export const TARGET_BIRTHDAY = new Date(2027, 8, 2, 0, 0, 0, 0); // September 2, 2027 00:00:00 local time

export const BDAY_PHOTOS = [
  {
    src: "/bday1.jpeg",
    title: "Sweetest Birthday Smiles 🌸",
    memory: "A truly unforgettable moment full of radiance!"
  },
  {
    src: "/bday2.jpeg",
    title: "Unforgettable Memories ✨",
    memory: "Your smile brightens the whole world!"
  },
  {
    src: "/bday3.jpeg",
    title: "Pure Radiance & Joy 💖",
    memory: "Cherished forever with endless love!"
  },
  {
    src: "/bday4.jpeg",
    title: "Forever Celebrating You 🎉",
    memory: "Wishing you infinite happiness and laughter!"
  }
];

export const LETTER_SECTIONS = [
  "My Dearest Jeni, my beautiful wife and soulmate,",
  "Happy, happiest Birthday! As the clock strikes midnight on this magical 2nd of September 2027, my heart overflows with gratitude for the day you were born and for every single moment I am blessed to spend by your side.",
  "From the quiet morning laughs and mischievous inside jokes, to sneaking candid smiles and holding hands through every journey — you make our life feel like the sweetest, most wonderful fairytale.",
  "You are my greatest confidante, my best friend, my guiding light, and the heartbeat of my world. No words in any language could ever fully express how proud, lucky, and utterly in love I am with you.",
  "On this special birthday, I make you a promise: to always cherish you, to make you smile through any storm, to dance with you in the rain, and to hold your hand forever through every step of our story.",
  "May this year and all the years ahead shower you with boundless health, radiant happiness, fulfilled dreams, and endless reasons to laugh with all your heart.",
  "Forever and always yours,\nWith all my love and devotion,\nYour husband, Abishek 💖💍✨"
];

// ==========================================================================
// WEB AUDIO API SOUND SYNTHESIZER (Hermetic, Zero External Audio Files)
// ==========================================================================
class SoundSynth {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  playTone(freq, type = "sine", duration = 0.15, gainVal = 0.1) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Audio fallback silent
    }
  }

  playTick() {
    this.playTone(900, "triangle", 0.04, 0.03);
  }

  playFanfare() {
    if (!this.enabled) return;
    const chords = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    chords.forEach((note, i) => {
      setTimeout(() => this.playTone(note, "sine", 0.45, 0.15), i * 160);
    });
  }

  playKeypress() {
    this.playTone(700 + Math.random() * 200, "sine", 0.08, 0.05);
  }

  playMagicTwinkle() {
    if (!this.enabled) return;
    const now = Date.now();
    if (this.lastTwinkleTime && now - this.lastTwinkleTime < 130) return;
    this.lastTwinkleTime = now;
    const freqs = [1046.5, 1318.51, 1567.98, 1760.0, 2093.0]; // C6, E6, G6, A6, C7
    const f = freqs[Math.floor(Math.random() * freqs.length)];
    this.playTone(f, "sine", 0.08, 0.035);
  }

  playError() {
    if (!this.enabled) return;
    this.playTone(220, "sawtooth", 0.25, 0.12);
    setTimeout(() => this.playTone(180, "sawtooth", 0.35, 0.15), 180);
  }

  playSuccess() {
    if (!this.enabled) return;
    const notes = [587.33, 739.99, 880, 1174.66]; // D5, F#5, A5, D6
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playTone(freq, "sine", 0.3, 0.12), idx * 110);
    });
  }

  playBlowout() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      // White noise puff
      const bufferSize = this.ctx.sampleRate * 0.18;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(800, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.18);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      whiteNoise.start();
    } catch (e) {}
  }

  playPop() {
    this.playTone(400, "triangle", 0.08, 0.2);
  }

  playTypewriter() {
    this.playTone(1200 + Math.random() * 400, "sine", 0.02, 0.025);
  }

  playCuteChime() {
    if (!this.enabled) return;
    this.playTone(880, "sine", 0.12, 0.08);
    setTimeout(() => this.playTone(1318.51, "sine", 0.2, 0.09), 60);
  }

  playWishBell() {
    if (!this.enabled) return;
    const bellNotes = [659.25, 783.99, 1046.5, 1318.51]; // E5, G5, C6, E6
    bellNotes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, "sine", 0.45, 0.1), i * 90);
    });
  }

  playBirthdayMusicBox(onComplete = null) {
    if (!this.enabled) return;
    this.stopBirthdayMusicBox();
    this.init();
    if (!this.ctx) return;

    this.musicBoxTimeouts = [];
    const notes = [
      [392.00, 0.28, 0],     // G4
      [392.00, 0.2, 280],    // G4
      [440.00, 0.45, 520],   // A4
      [392.00, 0.45, 920],   // G4
      [523.25, 0.5, 1320],   // C5
      [493.88, 0.8, 1750],   // B4

      [392.00, 0.28, 2550],  // G4
      [392.00, 0.2, 2830],   // G4
      [440.00, 0.45, 3070],  // A4
      [392.00, 0.45, 3470],  // G4
      [587.33, 0.5, 3870],   // D5
      [523.25, 0.8, 4300],   // C5

      [392.00, 0.28, 5100],  // G4
      [392.00, 0.2, 5380],   // G4
      [783.99, 0.5, 5620],   // G5
      [659.25, 0.5, 6060],   // E5
      [523.25, 0.45, 6500],  // C5
      [493.88, 0.45, 6900],  // B4
      [440.00, 0.7, 7300],   // A4

      [698.46, 0.28, 8050],  // F5
      [698.46, 0.2, 8330],   // F5
      [659.25, 0.5, 8570],   // E5
      [523.25, 0.5, 9010],   // C5
      [587.33, 0.5, 9450],   // D5
      [523.25, 1.1, 9890]    // C5
    ];

    notes.forEach(([freq, dur, delay]) => {
      const tid = setTimeout(() => {
        this.playTone(freq, "sine", dur, 0.1);
        this.playTone(freq * 2, "triangle", dur * 0.4, 0.025);
      }, delay);
      this.musicBoxTimeouts.push(tid);
    });

    const endTid = setTimeout(() => {
      if (typeof onComplete === "function") onComplete();
    }, 11200);
    this.musicBoxTimeouts.push(endTid);
    return true;
  }

  stopBirthdayMusicBox() {
    if (this.musicBoxTimeouts && this.musicBoxTimeouts.length > 0) {
      this.musicBoxTimeouts.forEach((tid) => clearTimeout(tid));
      this.musicBoxTimeouts = [];
    }
  }
}

const sound = new SoundSynth();

// ==========================================================================
// AMBIENT PARTICLES SYSTEM: CANDLELIGHT MOTES & FALLING ROSE PETALS
// ==========================================================================
class AmbientCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.petals = [];
    this.resize();

    window.addEventListener("resize", () => this.resize());
    this.initEntities();
    this.animate();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  createSparkle(stagger = false) {
    const isGold = Math.random() > 0.5;
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      size: Math.random() * 8 + 4,
      isGold: isGold,
      primaryColor: isGold ? "#ffd700" : "#ff2d75",
      accentColor: isGold ? "#fff4a3" : "#ff85c2",
      shadowColor: isGold ? "#ffd700" : "#ff2d75",
      isStar: Math.random() > 0.35,
      progress: stagger ? Math.random() : 0,
      lifeSpeed: Math.random() * 0.012 + 0.007,
      maxAlpha: Math.random() * 0.45 + 0.5,
      rotation: Math.random() * Math.PI * 2,
      spinSpeed: (Math.random() - 0.5) * 0.04,
      driftX: (Math.random() - 0.5) * 0.35,
      driftY: -Math.random() * 0.45 - 0.1
    };
  }

  initEntities() {
    // Canvas-based Birthday Sparkles (Gold and Magenta)
    this.sparkles = [];
    for (let i = 0; i < 45; i++) {
      this.sparkles.push(this.createSparkle(true));
    }

    // 25 Falling rose petals
    this.petals = [];
    for (let i = 0; i < 25; i++) {
      this.petals.push({
        x: Math.random() * this.width,
        y: Math.random() * -this.height,
        size: Math.random() * 14 + 10,
        speedY: Math.random() * 1.2 + 0.8,
        speedX: Math.random() * 1.5 - 0.75,
        angle: Math.random() * 360,
        spinSpeed: (Math.random() - 0.5) * 2,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.04 + 0.02,
        color: Math.random() > 0.4 ? "rgba(255, 110, 180, 0.65)" : "rgba(192, 57, 43, 0.75)"
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Render & update Birthday Sparkles (Gold and Magenta)
    for (let i = 0; i < this.sparkles.length; i++) {
      const s = this.sparkles[i];
      s.progress += s.lifeSpeed;
      s.x += s.driftX;
      s.y += s.driftY;
      s.rotation += s.spinSpeed;

      // When particle completes fade cycle or drifts offscreen, regenerate
      if (s.progress >= 1 || s.y < -20 || s.x < -20 || s.x > this.width + 20) {
        this.sparkles[i] = this.createSparkle(false);
        continue;
      }

      // Smooth sinusoidal fade in and out curve
      const currentAlpha = Math.sin(s.progress * Math.PI) * s.maxAlpha;
      if (currentAlpha <= 0) continue;

      const scale = 0.4 + 0.6 * Math.sin(s.progress * Math.PI);
      const currentSize = s.size * scale;

      this.ctx.save();
      this.ctx.translate(s.x, s.y);
      this.ctx.rotate(s.rotation);
      this.ctx.globalAlpha = Math.max(0, Math.min(1, currentAlpha));
      this.ctx.shadowBlur = s.size * 1.5;
      this.ctx.shadowColor = s.shadowColor;

      if (s.isStar) {
        // Draw 4-pointed shimmering sparkle star
        const rOuter = currentSize;
        const rInner = currentSize * 0.22;
        this.ctx.beginPath();
        for (let pt = 0; pt < 4; pt++) {
          const a = (pt * Math.PI) / 2;
          const aMid = a + Math.PI / 4;
          const px = Math.cos(a) * rOuter;
          const py = Math.sin(a) * rOuter;
          const mx = Math.cos(aMid) * rInner;
          const my = Math.sin(aMid) * rInner;
          if (pt === 0) this.ctx.moveTo(px, py);
          else this.ctx.lineTo(px, py);
          this.ctx.lineTo(mx, my);
        }
        this.ctx.closePath();
        this.ctx.fillStyle = s.primaryColor;
        this.ctx.fill();

        // Inner glowing core
        this.ctx.beginPath();
        this.ctx.arc(0, 0, Math.max(1, rInner * 0.9), 0, Math.PI * 2);
        this.ctx.fillStyle = s.accentColor;
        this.ctx.fill();
      } else {
        // Draw glowing circular sparkle orb with radiant corona
        this.ctx.beginPath();
        this.ctx.arc(0, 0, Math.max(1, currentSize * 0.5), 0, Math.PI * 2);
        this.ctx.fillStyle = s.primaryColor;
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.arc(0, 0, Math.max(0.8, currentSize * 0.22), 0, Math.PI * 2);
        this.ctx.fillStyle = s.accentColor;
        this.ctx.fill();
      }

      this.ctx.restore();
    }

    // Render Rose Petals
    this.petals.forEach((petal) => {
      petal.wobble += petal.wobbleSpeed;
      petal.y += petal.speedY;
      petal.x += petal.speedX + Math.sin(petal.wobble) * 0.8;
      petal.angle += petal.spinSpeed;

      if (petal.y > this.height + 30) {
        petal.y = -30;
        petal.x = Math.random() * this.width;
      }

      this.ctx.save();
      this.ctx.translate(petal.x, petal.y);
      this.ctx.rotate((petal.angle * Math.PI) / 180);

      // Draw stylized petal
      this.ctx.beginPath();
      this.ctx.ellipse(0, 0, petal.size * 0.5, petal.size * 0.8, Math.PI / 4, 0, 2 * Math.PI);
      this.ctx.fillStyle = petal.color;
      this.ctx.shadowColor = "rgba(255, 45, 117, 0.3)";
      this.ctx.shadowBlur = 6;
      this.ctx.fill();
      this.ctx.restore();
    });

    requestAnimationFrame(() => this.animate());
  }
}

// ==========================================================================
// CURSOR SPARKLE TRAIL & MYSTERY GIFT BOXES MAGIC EFFECT
// Creates a brilliant, enchanting sparkle trail that follows the user's cursor,
// with high-intensity fairy dust and glowing stars when hovering over the 3 mystery boxes.
// ==========================================================================
class CursorSparkles {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    this.sparks = [];
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // General ambient symbols
    this.ambientSymbols = ["💖", "✨", "🌸", "⭐", "💜"];

    // Box-specific thematic palettes & icons
    this.boxThemes = {
      1: {
        colors: ["#ffd700", "#fff4a3", "#ff6eb4", "#ffb347", "#ffffff"],
        symbols: ["✨", "⭐", "📸", "💖", "🌸"],
        glow: "rgba(255, 215, 0, 0.7)"
      },
      2: {
        colors: ["#ff2d75", "#ff85c2", "#ffd700", "#38bdf8", "#84fab0", "#ffffff"],
        symbols: ["✨", "⭐", "🎂", "🕯️", "🍓", "💖"],
        glow: "rgba(255, 45, 117, 0.7)"
      },
      3: {
        colors: ["#c084fc", "#e879f9", "#ff2d75", "#ffd700", "#ffffff"],
        symbols: ["✨", "⭐", "💌", "💖", "💍", "📜"],
        glow: "rgba(192, 132, 252, 0.7)"
      }
    };

    this.hoveredBoxId = null;
    this.lastPointerX = window.innerWidth / 2;
    this.lastPointerY = window.innerHeight / 2;
    this.idleSparkleInterval = null;

    this.resize();
    window.addEventListener("resize", () => this.resize());

    // Window level cursor tracking
    window.addEventListener("mousemove", (e) => {
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      this.handlePointerMove(e.clientX, e.clientY);
    });

    window.addEventListener("touchmove", (e) => {
      if (e.touches[0]) {
        this.lastPointerX = e.touches[0].clientX;
        this.lastPointerY = e.touches[0].clientY;
        this.handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    this.initMysteryBoxHoverListeners();
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.scale(this.dpr, this.dpr);
  }

  initMysteryBoxHoverListeners() {
    const boxCards = [
      { id: 1, el: document.getElementById("box-card-1") },
      { id: 2, el: document.getElementById("box-card-2") },
      { id: 3, el: document.getElementById("box-card-3") }
    ];

    boxCards.forEach(({ id, el }) => {
      if (!el) return;

      const onEnter = (clientX, clientY) => {
        this.hoveredBoxId = id;
        el.classList.add("sparkle-active");
        sound.playMagicTwinkle();

        // Spawn initial celebratory burst of magical fairy dust on box entrance
        this.spawnBoxSparkles(clientX, clientY, id, 12);

        // Ambient idle shimmer while hovering
        clearInterval(this.idleSparkleInterval);
        this.idleSparkleInterval = setInterval(() => {
          if (this.hoveredBoxId === id) {
            this.spawnBoxSparkles(
              this.lastPointerX + (Math.random() - 0.5) * 45,
              this.lastPointerY + (Math.random() - 0.5) * 45,
              id,
              2
            );
          }
        }, 90);
      };

      const onLeave = () => {
        if (this.hoveredBoxId === id) {
          this.hoveredBoxId = null;
          clearInterval(this.idleSparkleInterval);
        }
        el.classList.remove("sparkle-active");
      };

      el.addEventListener("mouseenter", (e) => onEnter(e.clientX, e.clientY));
      el.addEventListener("mousemove", (e) => {
        this.hoveredBoxId = id;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
        this.spawnBoxSparkles(e.clientX, e.clientY, id, 4);
        sound.playMagicTwinkle();
      });
      el.addEventListener("mouseleave", onLeave);

      // Touch events
      el.addEventListener("touchstart", (e) => {
        if (e.touches[0]) {
          onEnter(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });
      el.addEventListener("touchmove", (e) => {
        if (e.touches[0]) {
          this.lastPointerX = e.touches[0].clientX;
          this.lastPointerY = e.touches[0].clientY;
          this.spawnBoxSparkles(e.touches[0].clientX, e.touches[0].clientY, id, 3);
        }
      }, { passive: true });
      el.addEventListener("touchend", onLeave, { passive: true });
    });
  }

  handlePointerMove(x, y) {
    if (this.hoveredBoxId) {
      // High-intensity magical trail over gift box
      this.spawnBoxSparkles(x, y, this.hoveredBoxId, 4);
      sound.playMagicTwinkle();
    } else {
      // Subtle ambient cursor trail outside boxes
      this.spawnAmbientSpark(x, y);
    }
  }

  spawnAmbientSpark(x, y) {
    if (Math.random() > 0.45) return;
    const symbol = this.ambientSymbols[Math.floor(Math.random() * this.ambientSymbols.length)];
    this.sparks.push({
      type: "symbol",
      x: x + (Math.random() - 0.5) * 16,
      y: y + (Math.random() - 0.5) * 16,
      symbol,
      size: Math.random() * 10 + 10,
      alpha: 1,
      speedY: -Math.random() * 1.5 - 0.5,
      speedX: (Math.random() - 0.5) * 1.2,
      rotation: Math.random() * 360,
      spin: (Math.random() - 0.5) * 6,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.05,
      decay: 0.025
    });

    if (this.sparks.length > 130) {
      this.sparks.shift();
    }
  }

  spawnBoxSparkles(x, y, boxId, count = 3) {
    const theme = this.boxThemes[boxId] || this.boxThemes[1];

    for (let i = 0; i < count; i++) {
      const color = theme.colors[Math.floor(Math.random() * theme.colors.length)];
      const rand = Math.random();
      let type = "star";
      let symbol = "✨";

      if (rand < 0.48) {
        type = "star"; // Custom vector 4-point diamond sparkle star
      } else if (rand < 0.75) {
        type = "orb";  // Luminous fairy dust orb
      } else {
        type = "symbol"; // Thematic icon (📸, 🎂, 💌, ⭐, 💖)
        symbol = theme.symbols[Math.floor(Math.random() * theme.symbols.length)];
      }

      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2.8 + 0.8;

      this.sparks.push({
        type,
        symbol,
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 1.8 + 0.8), // Upward floating drift
        size: type === "star" ? Math.random() * 9 + 6 : type === "orb" ? Math.random() * 5 + 3 : Math.random() * 12 + 12,
        color,
        glowColor: theme.glow,
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015,
        rotation: Math.random() * 360,
        spin: (Math.random() - 0.5) * 8,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.08 + 0.04
      });
    }

    if (this.sparks.length > 160) {
      this.sparks.splice(0, this.sparks.length - 160);
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.wobble += s.wobbleSpeed || 0.05;
      s.x += (s.vx || s.speedX || 0) + Math.sin(s.wobble) * 0.6;
      s.y += (s.vy || s.speedY || 0);
      s.alpha -= (s.decay || 0.025);
      s.rotation += (s.spin || 0);

      if (s.alpha <= 0 || s.y < -30 || s.x < -30 || s.x > this.width + 30) {
        this.sparks.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha));
      this.ctx.translate(s.x, s.y);
      this.ctx.rotate((s.rotation * Math.PI) / 180);

      if (s.type === "star") {
        // Draw 4-point diamond sparkle star
        const rOuter = s.size;
        const rInner = s.size * 0.22;
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = s.glowColor || s.color;
        this.ctx.fillStyle = s.color;

        this.ctx.beginPath();
        for (let pt = 0; pt < 4; pt++) {
          const a = (pt * Math.PI) / 2;
          const aMid = a + Math.PI / 4;
          const px = Math.cos(a) * rOuter;
          const py = Math.sin(a) * rOuter;
          const mx = Math.cos(aMid) * rInner;
          const my = Math.sin(aMid) * rInner;
          if (pt === 0) this.ctx.moveTo(px, py);
          else this.ctx.lineTo(px, py);
          this.ctx.lineTo(mx, my);
        }
        this.ctx.closePath();
        this.ctx.fill();

        // Bright white center core
        this.ctx.beginPath();
        this.ctx.arc(0, 0, Math.max(1, rInner * 0.8), 0, Math.PI * 2);
        this.ctx.fillStyle = "#ffffff";
        this.ctx.fill();

      } else if (s.type === "orb") {
        // Glowing stardust mote
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = s.glowColor || s.color;
        this.ctx.fillStyle = s.color;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, s.size * 0.5, 0, Math.PI * 2);
        this.ctx.fill();

      } else {
        // Symbol glyph
        this.ctx.font = `${s.size}px 'Poppins', sans-serif`;
        this.ctx.textAlign = "center";
        this.ctx.textBaseline = "middle";
        this.ctx.fillText(s.symbol, 0, 0);
      }

      this.ctx.restore();
    }

    requestAnimationFrame(() => this.animate());
  }
}

// ==========================================================================
// ADVANCED CANVAS-BASED CONFETTI ENGINE
// Physics-driven multi-particle celebration featuring 3D tumbling ribbons,
// shimmering golden stars, fluttering romantic hearts & dual stadium cannons
// ==========================================================================
class ConfettiEngine {
  constructor(canvasId = "confetti-canvas") {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      this.canvas = document.createElement("canvas");
      this.canvas.id = "confetti-canvas";
      this.canvas.style.position = "fixed";
      this.canvas.style.top = "0";
      this.canvas.style.left = "0";
      this.canvas.style.width = "100vw";
      this.canvas.style.height = "100vh";
      this.canvas.style.pointerEvents = "none";
      this.canvas.style.zIndex = "9998";
      document.body.appendChild(this.canvas);
    }
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.animId = null;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.palette = [
      { primary: "#ffd700", back: "#c99718" }, // Warm Gold
      { primary: "#ff2d75", back: "#b3003b" }, // Hot Magenta / Crimson
      { primary: "#ff6eb4", back: "#c43d7c" }, // Sweet Pink
      { primary: "#00e676", back: "#00a352" }, // Bright Emerald
      { primary: "#38bdf8", back: "#0284c7" }, // Sky Cyan
      { primary: "#e879f9", back: "#9333ea" }, // Orchid / Purple
      { primary: "#fff5a6", back: "#eab308" }, // Champagne Sparkle
      { primary: "#ffffff", back: "#d1d5db" }  // Diamond White
    ];

    this.resize();
    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.scale(this.dpr, this.dpr);
  }

  /**
   * Spawn a burst of particles from given origin coordinates.
   */
  burst({
    originX = this.width / 2,
    originY = this.height / 2,
    count = 80,
    spread = Math.PI * 2,
    angle = -Math.PI / 2,
    speedMin = 6,
    speedMax = 18,
    gravity = 0.28,
    decayMin = 0.007,
    decayMax = 0.016,
    shapes = ["ribbon", "heart", "star", "circle"]
  } = {}) {
    for (let i = 0; i < count; i++) {
      const colorObj = this.palette[Math.floor(Math.random() * this.palette.length)];
      const pAngle = (angle - spread / 2) + Math.random() * spread;
      const speed = speedMin + Math.random() * (speedMax - speedMin);
      const shape = shapes[Math.floor(Math.random() * shapes.length)];

      this.particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(pAngle) * speed + (Math.random() - 0.5) * 1.5,
        vy: Math.sin(pAngle) * speed + (Math.random() - 0.5) * 1.5,
        shape,
        color: colorObj.primary,
        backColor: colorObj.back,
        size: shape === "heart" ? Math.random() * 8 + 8 : shape === "star" ? Math.random() * 8 + 6 : Math.random() * 7 + 7,
        widthRatio: Math.random() * 0.4 + 0.6,
        alpha: 1,
        decay: decayMin + Math.random() * (decayMax - decayMin),
        gravity: gravity * (0.85 + Math.random() * 0.3),
        drag: 0.982,
        rotation: Math.random() * Math.PI * 2,
        spinSpeed: (Math.random() - 0.5) * 0.2,
        pitch: Math.random() * Math.PI * 2,
        pitchSpeed: (Math.random() - 0.5) * 0.25,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.05 + Math.random() * 0.06,
        wobbleAmp: 0.8 + Math.random() * 1.2
      });
    }

    if (!this.animId) {
      this.animate();
    }
  }

  /**
   * The celebratory Vault Unlock confetti animation:
   * Triggers automatically when passcode is verified correctly.
   * Multi-stage salvo:
   * 1. High-velocity radial burst centered right on the vault card / dialpad.
   * 2. +140ms: Dual cross-firing stadium cannons from bottom corners.
   * 3. +320ms: Cascading shower of golden stars & romantic hearts.
   */
  celebrateVaultUnlock(vaultElement = null) {
    let centerX = this.width / 2;
    let centerY = this.height / 2;

    if (vaultElement && typeof vaultElement.getBoundingClientRect === "function") {
      const rect = vaultElement.getBoundingClientRect();
      centerX = rect.left + rect.width / 2;
      centerY = rect.top + rect.height * 0.45;
    }

    // Wave 1: Immediate explosive radial blast from vault lock center
    this.burst({
      originX: centerX,
      originY: centerY,
      count: 140,
      spread: Math.PI * 2,
      angle: -Math.PI / 2,
      speedMin: 8,
      speedMax: 24,
      gravity: 0.26,
      decayMin: 0.006,
      decayMax: 0.014,
      shapes: ["ribbon", "heart", "star", "circle"]
    });

    // Wave 2 (+140ms): Angled cannons firing from bottom-left and bottom-right corners
    setTimeout(() => {
      sound.playPop();
      // Left corner cannon firing upward diagonally
      this.burst({
        originX: Math.max(30, this.width * 0.08),
        originY: this.height - 20,
        count: 70,
        spread: Math.PI / 3,
        angle: -Math.PI / 3.2,
        speedMin: 14,
        speedMax: 28,
        gravity: 0.32,
        decayMin: 0.007,
        decayMax: 0.015,
        shapes: ["ribbon", "star", "circle"]
      });

      // Right corner cannon firing upward diagonally
      this.burst({
        originX: Math.min(this.width - 30, this.width * 0.92),
        originY: this.height - 20,
        count: 70,
        spread: Math.PI / 3,
        angle: -Math.PI + Math.PI / 3.2,
        speedMin: 14,
        speedMax: 28,
        gravity: 0.32,
        decayMin: 0.007,
        decayMax: 0.015,
        shapes: ["ribbon", "star", "circle"]
      });
    }, 140);

    // Wave 3 (+320ms): Cascading heart & golden star rain across upper screen
    setTimeout(() => {
      this.burst({
        originX: this.width * 0.3,
        originY: Math.max(40, this.height * 0.15),
        count: 45,
        spread: Math.PI * 0.8,
        angle: -Math.PI / 2,
        speedMin: 4,
        speedMax: 12,
        gravity: 0.22,
        decayMin: 0.005,
        decayMax: 0.011,
        shapes: ["heart", "star"]
      });
      this.burst({
        originX: this.width * 0.7,
        originY: Math.max(40, this.height * 0.15),
        count: 45,
        spread: Math.PI * 0.8,
        angle: -Math.PI / 2,
        speedMin: 4,
        speedMax: 12,
        gravity: 0.22,
        decayMin: 0.005,
        decayMax: 0.011,
        shapes: ["heart", "star"]
      });
    }, 320);
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];

      // Physics integration
      p.x += p.vx + Math.sin(p.wobble) * p.wobbleAmp;
      p.y += p.vy;
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.wobble += p.wobbleSpeed;
      p.rotation += p.spinSpeed;
      p.pitch += p.pitchSpeed;
      p.alpha -= p.decay;

      // Remove dead or off-screen particles
      if (p.alpha <= 0 || p.y > this.height + 60) {
        this.particles.splice(i, 1);
        continue;
      }

      const cosPitch = Math.cos(p.pitch);
      const isFront = cosPitch >= 0;
      const fillStyle = isFront ? p.color : p.backColor;

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.rotation);
      this.ctx.scale(1, Math.max(0.12, Math.abs(cosPitch)));

      if (p.shape === "heart") {
        // Draw crisp celebratory Heart
        const s = p.size;
        this.ctx.fillStyle = fillStyle;
        this.ctx.beginPath();
        const topH = s * 0.3;
        this.ctx.moveTo(0, topH);
        this.ctx.bezierCurveTo(0, 0, -s / 2, 0, -s / 2, topH);
        this.ctx.bezierCurveTo(-s / 2, (s + topH) / 2, 0, (s + topH) / 1.35, 0, s);
        this.ctx.bezierCurveTo(0, (s + topH) / 1.35, s / 2, (s + topH) / 2, s / 2, topH);
        this.ctx.bezierCurveTo(s / 2, 0, 0, 0, 0, topH);
        this.ctx.closePath();
        this.ctx.fill();
      } else if (p.shape === "star") {
        // Draw 4-point golden shimmer star
        const rOuter = p.size;
        const rInner = p.size * 0.28;
        this.ctx.fillStyle = fillStyle;
        this.ctx.beginPath();
        for (let pt = 0; pt < 4; pt++) {
          const a = (pt * Math.PI) / 2;
          const aMid = a + Math.PI / 4;
          const px = Math.cos(a) * rOuter;
          const py = Math.sin(a) * rOuter;
          const mx = Math.cos(aMid) * rInner;
          const my = Math.sin(aMid) * rInner;
          if (pt === 0) this.ctx.moveTo(px, py);
          else this.ctx.lineTo(px, py);
          this.ctx.lineTo(mx, my);
        }
        this.ctx.closePath();
        this.ctx.fill();
      } else if (p.shape === "circle") {
        // Gold Coin / Sequins
        this.ctx.fillStyle = fillStyle;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        // 3D Metallic Ribbon Flake
        const w = p.size * 1.5;
        const h = p.size * p.widthRatio;
        this.ctx.fillStyle = fillStyle;
        this.ctx.fillRect(-w / 2, -h / 2, w, h);
      }

      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      this.animId = requestAnimationFrame(() => this.animate());
    } else {
      this.ctx.clearRect(0, 0, this.width, this.height);
      this.animId = null;
    }
  }
}

let globalConfettiEngine = null;

function getConfettiEngine() {
  if (!globalConfettiEngine) {
    globalConfettiEngine = new ConfettiEngine("confetti-canvas");
  }
  return globalConfettiEngine;
}

function fireConfetti(originX, originY) {
  sound.playPop();
  getConfettiEngine().burst({
    originX: originX ?? window.innerWidth / 2,
    originY: originY ?? window.innerHeight / 2,
    count: 100
  });
}

// ==========================================================================
// MASTER APPLICATION CONTROLLER
// ==========================================================================
class SecretBirthdayApp {
  constructor() {
    this.currentStage = 1;
    this.countdownSeconds = 5;
    this.countdownTimer = null;
    this.clockInterval = null;

    // PIN lockscreen state
    this.currentPin = "";
    this.isPinLocked = false;

    // Birthday Photos Pool (bday1.jpeg, bday2.jpeg, bday3.jpeg, bday4.jpeg)
    this.bdayPhotos = BDAY_PHOTOS;
    this.unseenPhotoIndices = [];
    this.lastShownPhotoIndex = -1;
    this.currentPhotoIndex = 0;
    this.totalPhotoShuffles = 0;
    this.keyPressEntries = [];

    // Cake state
    this.candlesLit = 7;

    // Typewriter state
    this.typingInterval = null;
    this.isTyping = false;

    // DOM references
    this.initDOMElements();
    this.initAudioToggle();
    this.initStageNavigation();
    this.initStage1Countdown();
    this.initStage2Lockscreen();
    this.initStage3Teaser();
    this.initStage4Modals();
    this.initKeyboardShortcuts();
  }

  initDOMElements() {
    // Stage panels
    this.stages = {
      1: document.getElementById("stage-1"),
      2: document.getElementById("stage-2"),
      3: document.getElementById("stage-3"),
      4: document.getElementById("stage-4")
    };

    // Curtains & Stage 1 Elements
    this.curtainsGate = document.getElementById("theatrical-curtains-gate");
    this.centerStage = document.getElementById("theatrical-center-stage");
    this.curtainLeft = document.getElementById("curtain-left");
    this.curtainRight = document.getElementById("curtain-right");

    // Clock Hands (SVG)
    this.svgHandHour = document.getElementById("svg-hand-hour");
    this.svgHandMinute = document.getElementById("svg-hand-minute");
    this.svgHandSecond = document.getElementById("svg-hand-second");

    // Digits
    this.digitHours = document.getElementById("digit-hours");
    this.digitMinutes = document.getElementById("digit-minutes");
    this.digitSeconds = document.getElementById("digit-seconds");
    this.digitalTimeDisplay = document.getElementById("digital-clock-time");
    this.btnOpenNow = document.getElementById("btn-open-now");
    this.clockContainer = document.getElementById("golden-clock-container");

    // Lockscreen & Circle Photo Space
    this.lockscreenCard = document.getElementById("lockscreen-card");
    this.lockscreenCameoWrapper = document.getElementById("lockscreen-cameo-wrapper");
    this.circleSpace = document.getElementById("lockscreen-circle-space") || document.querySelector(".cameo-golden-ring");
    this.circleImg = document.getElementById("lockscreen-mascot-img");
    this.lockscreenMascot = this.circleImg;
    this.circleBadge = document.getElementById("lockscreen-cameo-badge") || document.querySelector(".cameo-badge");
    this.lockscreenCameoBadge = this.circleBadge;
    this.pinDots = document.querySelectorAll(".pin-dot");
    this.feedbackText = document.getElementById("feedback-text");
    this.passcodeFeedback = document.getElementById("passcode-feedback");
    this.dialpad = document.getElementById("dialpad-grid");
    this.btnClearPin = document.getElementById("btn-clear-pin");
    this.btnSubmitPin = document.getElementById("btn-submit-pin");

    // Birthday Photo Lightbox Modal Elements
    this.photoLightboxModal = document.getElementById("photo-lightbox-modal");
    this.lightboxBackdrop = document.getElementById("lightbox-backdrop");
    this.lightboxCloseBtn = document.getElementById("lightbox-close-btn");
    this.lightboxFullImg = document.getElementById("lightbox-full-img");
    this.lightboxTitle = document.getElementById("lightbox-title");
    this.lightboxCounter = document.getElementById("lightbox-counter");
    this.lightboxPrevBtn = document.getElementById("lightbox-prev-btn");
    this.lightboxNextBtn = document.getElementById("lightbox-next-btn");

    // Teaser
    this.teaserCard = document.getElementById("teaser-card");
    this.teaserMascot = document.getElementById("teaser-mascot-img");
    this.mascotSpeech = document.getElementById("mascot-speech-bubble");
    this.btnYes = document.getElementById("btn-teaser-yes");
    this.btnNo = document.getElementById("btn-teaser-no");
    this.archedHeader = document.getElementById("arched-header-wrapper");

    // Modals
    this.modalClothesline = document.getElementById("modal-clothesline");
    this.modalCake = document.getElementById("modal-cake");
    this.modalLetter = document.getElementById("modal-letter");
  }

  initAudioToggle() {
    const soundBtn = document.getElementById("sound-toggle-btn");
    const soundIcon = document.getElementById("sound-icon");
    const soundText = document.getElementById("sound-status-text");

    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        const isEnabled = sound.toggle();
        soundIcon.textContent = isEnabled ? "🔊" : "🔇";
        soundText.textContent = isEnabled ? "Sound ON" : "Muted";
        if (isEnabled) sound.playKeypress();
      });
    }
  }

  initStageNavigation() {
    this.navButtons = {
      1: document.getElementById("nav-btn-stage-1"),
      2: document.getElementById("nav-btn-stage-2"),
      3: document.getElementById("nav-btn-stage-3"),
      4: document.getElementById("nav-btn-stage-4")
    };

    Object.keys(this.navButtons).forEach((stageKey) => {
      const btn = this.navButtons[stageKey];
      if (btn) {
        btn.addEventListener("click", () => {
          this.switchStage(parseInt(stageKey, 10));
        });
      }
    });
  }

  switchStage(stageNum) {
    if (stageNum < 1 || stageNum > 4) return;
    this.currentStage = stageNum;

    // Update body class
    document.body.className = `stage-${stageNum}-active`;

    if (stageNum === 1) {
      if (this.curtainsGate) this.curtainsGate.classList.remove("curtains-opened");
      if (this.centerStage) this.centerStage.classList.remove("fade-out");
      const clockScene = document.getElementById("stage-1-clock-scene");
      if (clockScene) clockScene.classList.remove("fade-out");
      this.isRevealed = false;
      if (!this.clockInterval) {
        this.initStage1Countdown();
      }
    }

    // Update nav states
    Object.keys(this.stages).forEach((key) => {
      const sNum = parseInt(key, 10);
      const panel = this.stages[sNum];
      const navBtn = this.navButtons[sNum];

      if (panel) {
        if (sNum === stageNum) {
          panel.classList.add("visible");
        } else {
          panel.classList.remove("visible");
        }
      }

      if (navBtn) {
        if (sNum <= stageNum) {
          navBtn.removeAttribute("disabled");
        }
        if (sNum === stageNum) {
          navBtn.classList.add("active");
          navBtn.classList.remove("completed");
        } else if (sNum < stageNum) {
          navBtn.classList.remove("active");
          navBtn.classList.add("completed");
        } else {
          navBtn.classList.remove("active", "completed");
        }
      }
    });

    sound.playKeypress();
  }

  // ==========================================================================
  // STAGE 1: REAL-TIME SYNCED CLOCK & CURTAIN REVEAL
  // ==========================================================================
  renderClockTickDots() {
    const group = document.getElementById("clock-tick-dots");
    if (!group || group.children.length > 0) return;
    const cx = 200, cy = 200, r = 148;
    for (let i = 0; i < 60; i++) {
      const angle = (i * 6 * Math.PI) / 180;
      const x = cx + r * Math.sin(angle);
      const y = cy - r * Math.cos(angle);
      const isHour = i % 5 === 0;
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", x.toFixed(2));
      dot.setAttribute("cy", y.toFixed(2));
      dot.setAttribute("r", isHour ? "2" : "1");
      dot.setAttribute("class", isHour ? "clock-tick-dot hour-tick" : "clock-tick-dot");
      group.appendChild(dot);
    }
  }

  initStage1Countdown() {
    this.renderClockTickDots();
    this.isRevealed = false;

    // Cache hands and countdown display elements
    this.svgHandHour = document.getElementById("svg-hand-hour");
    this.svgHandMinute = document.getElementById("svg-hand-minute");
    this.svgHandSecond = document.getElementById("svg-hand-second");
    this.digitDays = document.getElementById("digit-days");
    this.digitHours = document.getElementById("digit-hours");
    this.digitMinutes = document.getElementById("digit-minutes");
    this.digitSeconds = document.getElementById("digit-seconds");

    const updateClockAndCountdown = () => {
      if (this.isRevealed) return;
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();

      // 1. Update Analog Clock Hands from real current time:
      const hourAngle = (hours % 12) * 30 + minutes * 0.5;
      const minuteAngle = minutes * 6 + seconds * 0.1;
      const secondAngle = seconds * 6;

      if (this.svgHandHour) {
        this.svgHandHour.style.transform = `rotate(${hourAngle}deg)`;
      }
      if (this.svgHandMinute) {
        this.svgHandMinute.style.transform = `rotate(${minuteAngle}deg)`;
      }
      if (this.svgHandSecond) {
        this.svgHandSecond.style.transform = `rotate(${secondAngle}deg)`;
      }

      // 2. Calculate time remaining until September 2, 2027 00:00:00 (Midnight):
      const targetTime = TARGET_BIRTHDAY.getTime();
      let diffMs = targetTime - now.getTime();

      if (diffMs <= 0) {
        diffMs = 0;
        if (this.digitDays) this.digitDays.textContent = "00";
        if (this.digitHours) this.digitHours.textContent = "00";
        if (this.digitMinutes) this.digitMinutes.textContent = "00";
        if (this.digitSeconds) this.digitSeconds.textContent = "00";
        this.triggerMidnightReveal();
        return;
      }

      const totalRemainingSeconds = Math.floor(diffMs / 1000);
      const remDays = Math.floor(totalRemainingSeconds / 86400);
      const remHours = Math.floor((totalRemainingSeconds % 86400) / 3600);
      const remMinutes = Math.floor((totalRemainingSeconds % 3600) / 60);
      const remSeconds = totalRemainingSeconds % 60;

      const dFormatted = String(remDays).padStart(2, "0");
      const hFormatted = String(remHours).padStart(2, "0");
      const mFormatted = String(remMinutes).padStart(2, "0");
      const sFormatted = String(remSeconds).padStart(2, "0");

      if (this.digitDays) this.digitDays.textContent = dFormatted;
      if (this.digitHours) this.digitHours.textContent = hFormatted;
      if (this.digitMinutes) this.digitMinutes.textContent = mFormatted;
      if (this.digitSeconds) this.digitSeconds.textContent = sFormatted;
    };

    // Initial update
    updateClockAndCountdown();

    // Regular 1-second ticking interval
    this.clockInterval = setInterval(() => {
      sound.playTick();
      updateClockAndCountdown();
    }, 1000);

    // Option to open immediately via button
    if (this.btnOpenNow) {
      this.btnOpenNow.addEventListener("click", () => {
        sound.playPop();
        this.triggerMidnightReveal();
      });
    }

    // Option to open immediately by clicking on the clock
    if (this.clockContainer) {
      this.clockContainer.addEventListener("click", () => {
        if (!this.isRevealed) {
          sound.playPop();
          this.triggerMidnightReveal();
        }
      });
    }
  }

  triggerMidnightReveal() {
    if (this.isRevealed) return;
    this.isRevealed = true;
    if (this.clockInterval) clearInterval(this.clockInterval);

    sound.playFanfare();
    fireConfetti();

    // Snap clock hands straight to midnight (0 degrees)
    if (this.svgHandHour) this.svgHandHour.style.transform = "rotate(0deg)";
    if (this.svgHandMinute) this.svgHandMinute.style.transform = "rotate(0deg)";
    if (this.svgHandSecond) this.svgHandSecond.style.transform = "rotate(0deg)";

    if (this.digitDays) this.digitDays.textContent = "00";
    if (this.digitHours) this.digitHours.textContent = "00";
    if (this.digitMinutes) this.digitMinutes.textContent = "00";
    if (this.digitSeconds) this.digitSeconds.textContent = "00";

    const banner = document.getElementById("countdown-status-banner");
    if (banner) {
      banner.innerHTML = "✨ <strong>IT'S MIDNIGHT ON SEPTEMBER 2ND! HAPPY BIRTHDAY JENI!</strong> ✨";
      banner.style.color = "#ffd700";
    }

    // Part the red velvet curtains open dramatically from the center!
    if (this.curtainsGate) {
      this.curtainsGate.classList.add("curtains-opened");
    }

    if (this.centerStage) {
      this.centerStage.classList.add("fade-out");
    }

    // Transition smoothly into Stage 2 (Shinchan Secret Vault) after curtains part
    setTimeout(() => {
      this.switchStage(2);
    }, 2200);
  }

  // ==========================================================================
  // STAGE 2: SHINCHAN SECRET LOCKSCREEN & BIRTHDAY PHOTOS REVEAL
  // ==========================================================================
  initStage2Lockscreen() {
    // Preload birthday photos for instantaneous responsiveness
    this.bdayPhotos.forEach((photo) => {
      const preloadImg = new Image();
      preloadImg.src = photo.src;
    });

    this.initPhotoLightbox();

    if (!this.dialpad) return;

    this.dialpad.addEventListener("click", (e) => {
      const button = e.target.closest(".dial-key");
      if (!button || this.isPinLocked) return;

      const digit = button.getAttribute("data-digit");
      const action = button.getAttribute("data-action");

      if (action === "backspace") {
        this.deletePinDigit();
      } else if (digit === "*") {
        this.showPinHint();
      } else if (digit !== null && /^[0-9]$/.test(digit)) {
        // Pressing any number key displays a random unrepeated photo inside that button
        this.handleNumberKeyPress(digit);
      }
    });

    if (this.btnClearPin) {
      this.btnClearPin.addEventListener("click", () => this.clearPin());
    }

    if (this.btnSubmitPin) {
      this.btnSubmitPin.addEventListener("click", () => this.verifyPasscode());
    }
  }

  // Get next random birthday photo index without repeating until all 4 have been shown
  getNextUnseenPhotoIndex() {
    if (!this.bdayPhotos || this.bdayPhotos.length === 0) return 0;

    // If pool is empty, re-populate with all 4 indices [0, 1, 2, 3] and shuffle
    if (this.unseenPhotoIndices.length === 0) {
      const all = [0, 1, 2, 3];
      for (let i = all.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [all[i], all[j]] = [all[j], all[i]];
      }
      // Ensure no consecutive repeat across cycle boundaries
      if (this.lastShownPhotoIndex !== -1 && all[0] === this.lastShownPhotoIndex && all.length > 1) {
        [all[0], all[all.length - 1]] = [all[all.length - 1], all[0]];
      }
      this.unseenPhotoIndices = all;
    }

    // Extract next unrepeated photo index
    const chosenIndex = this.unseenPhotoIndices.shift();
    this.lastShownPhotoIndex = chosenIndex;
    this.currentPhotoIndex = chosenIndex;
    this.totalPhotoShuffles++;
    return chosenIndex;
  }

  // Display a random unrepeated birthday photo directly inside the pressed button
  handleNumberKeyPress(digit) {
    if (this.isPinLocked || this.currentPin.length >= 4) return;

    // 1. Locate the specific circular dial button for this digit
    const button = document.querySelector(`.dial-key[data-digit="${digit}"]`);

    // 2. Select next random unrepeated photo
    const photoIndex = this.getNextUnseenPhotoIndex();
    const photo = this.bdayPhotos[photoIndex];

    if (button && photo) {
      const prevBg = button.style.backgroundImage;
      const prevHadPhoto = button.classList.contains("has-photo");

      // Reveal photo directly inside this pressed button
      button.style.backgroundImage = `url("${photo.src}")`;
      button.classList.remove("has-photo");
      void button.offsetWidth; // Force reflow to re-trigger pop animation
      button.classList.add("has-photo");
      button.setAttribute("data-photo-index", photoIndex);
      button.title = `${photo.title} (Double-click to view large)`;

      this.keyPressEntries.push({
        digit,
        button,
        photoIndex,
        prevBg,
        prevHadPhoto
      });
    }

    // 3. Append digit to the PIN sequence
    this.appendPinDigit(digit);
  }

  initPhotoLightbox() {
    const triggerTarget = this.circleSpace || this.lockscreenCameoWrapper;
    if (triggerTarget) {
      triggerTarget.addEventListener("click", () => {
        this.openLightbox(this.currentPhotoIndex);
      });
    }

    if (this.dialpad) {
      this.dialpad.addEventListener("dblclick", (e) => {
        const btn = e.target.closest(".dial-key.has-photo");
        if (btn) {
          const idx = btn.getAttribute("data-photo-index");
          if (idx !== null) {
            this.openLightbox(parseInt(idx, 10));
          }
        }
      });
    }

    if (this.lightboxCloseBtn) {
      this.lightboxCloseBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.closeLightbox();
      });
    }

    if (this.lightboxBackdrop) {
      this.lightboxBackdrop.addEventListener("click", () => {
        this.closeLightbox();
      });
    }

    if (this.lightboxPrevBtn) {
      this.lightboxPrevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.currentPhotoIndex = (this.currentPhotoIndex - 1 + 4) % 4;
        this.updateLightboxUI(this.currentPhotoIndex);
        sound.playKeypress();
      });
    }

    if (this.lightboxNextBtn) {
      this.lightboxNextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.currentPhotoIndex = (this.currentPhotoIndex + 1) % 4;
        this.updateLightboxUI(this.currentPhotoIndex);
        sound.playKeypress();
      });
    }
  }

  openLightbox(index) {
    if (!this.photoLightboxModal) return;
    this.currentPhotoIndex = index;
    this.updateLightboxUI(index);
    this.photoLightboxModal.classList.add("active");
    this.photoLightboxModal.setAttribute("aria-hidden", "false");
    sound.playPop();
  }

  closeLightbox() {
    if (!this.photoLightboxModal) return;
    this.photoLightboxModal.classList.remove("active");
    this.photoLightboxModal.setAttribute("aria-hidden", "true");
  }

  updateLightboxUI(index) {
    const photo = this.bdayPhotos[index];
    if (!photo) return;
    if (this.lightboxFullImg) {
      this.lightboxFullImg.src = photo.src;
      this.lightboxFullImg.alt = photo.title;
    }
    if (this.lightboxTitle) {
      this.lightboxTitle.textContent = photo.title;
    }
    if (this.lightboxCounter) {
      this.lightboxCounter.textContent = `${index + 1} / 4`;
    }
  }

  appendPinDigit(digit) {
    if (this.currentPin.length >= 4) return;
    this.currentPin += digit;
    sound.playKeypress();
    this.updatePinDotsUI();

    if (this.currentPin.length === 4) {
      // Auto-submit after 4th digit entered
      setTimeout(() => this.verifyPasscode(), 200);
    }
  }

  deletePinDigit() {
    if (this.currentPin.length === 0) return;
    this.currentPin = this.currentPin.slice(0, -1);
    sound.playKeypress();
    this.updatePinDotsUI();

    // Revert the last pressed key's photo and return photo to the unseen pool
    if (this.keyPressEntries.length > 0) {
      const lastEntry = this.keyPressEntries.pop();
      if (lastEntry) {
        if (typeof lastEntry.photoIndex === "number") {
          this.unseenPhotoIndices.unshift(lastEntry.photoIndex);
        }
        if (lastEntry.button) {
          if (lastEntry.prevHadPhoto) {
            lastEntry.button.style.backgroundImage = lastEntry.prevBg;
          } else {
            lastEntry.button.style.backgroundImage = "";
            lastEntry.button.classList.remove("has-photo");
            lastEntry.button.removeAttribute("data-photo-index");
            lastEntry.button.removeAttribute("title");
          }
        }
      }
    }
  }

  clearPin() {
    this.currentPin = "";
    sound.playKeypress();
    this.updatePinDotsUI();
    this.resetFeedback();
    this.clearAllKeyPhotos();
  }

  clearAllKeyPhotos() {
    document.querySelectorAll(".dial-key").forEach((btn) => {
      btn.style.backgroundImage = "";
      btn.classList.remove("has-photo");
      btn.removeAttribute("data-photo-index");
      btn.removeAttribute("title");
    });
    this.keyPressEntries = [];
    this.unseenPhotoIndices = [];
  }

  updatePinDotsUI() {
    this.pinDots.forEach((dot, index) => {
      if (index < this.currentPin.length) {
        dot.classList.add("filled");
      } else {
        dot.classList.remove("filled", "error", "success");
      }
    });
  }

  showPinHint() {
    sound.playKeypress();
    if (this.feedbackText) {
      this.feedbackText.textContent = `Shinchan whispers: "Psst Jeni! Abishek set the code to your birthday: 0902 (or 2027)!"`;
      this.passcodeFeedback.className = "passcode-feedback success";
    }
  }

  resetFeedback() {
    if (this.feedbackText) {
      this.feedbackText.textContent = "Hint: Jeni's birthday date (0902) or year (2027)";
      this.passcodeFeedback.className = "passcode-feedback";
    }
  }

  verifyPasscode() {
    if (this.isPinLocked || this.currentPin.length === 0) return;

    if (VALID_PASSCODES.includes(this.currentPin) || this.currentPin === TARGET_PASSCODE) {
      // SUCCESS!
      this.isPinLocked = true;
      sound.playSuccess();

      // Trigger automatic canvas-based confetti animation on vault unlock
      const targetCard = this.lockscreenCard || document.getElementById("lockscreen-card");
      getConfettiEngine().celebrateVaultUnlock(targetCard);

      this.pinDots.forEach((dot) => dot.classList.add("success"));
      if (this.feedbackText) {
        this.feedbackText.textContent = "🎉 Woohoo! Happy Birthday Jeni! Vault unlocked!";
        this.passcodeFeedback.className = "passcode-feedback success";
      }

      // Transition to Stage 3
      setTimeout(() => {
        this.switchStage(3);
        this.isPinLocked = false;
      }, 1500);
    } else {
      // WRONG PASSCODE
      this.isPinLocked = true;
      sound.playError();

      // Shake animation
      if (this.lockscreenCard) {
        this.lockscreenCard.classList.add("shake");
      }

      // Flip to shinchan-wrong.png
      if (this.lockscreenMascot) {
        this.lockscreenMascot.src = "/assets/shinchan-wrong.png";
      }

      this.pinDots.forEach((dot) => dot.classList.add("error"));

      if (this.feedbackText) {
        this.feedbackText.textContent = `Shinchan: "Baka! Wrong code! Try ${TARGET_PASSCODE}!" 😜`;
        this.passcodeFeedback.className = "passcode-feedback error";
      }

      setTimeout(() => {
        if (this.lockscreenCard) {
          this.lockscreenCard.classList.remove("shake");
        }
        if (this.lockscreenMascot) {
          this.lockscreenMascot.src = "/assets/shinchan-birthday.png";
        }
        this.clearPin();
        this.isPinLocked = false;
      }, 1400);
    }
  }

  // ==========================================================================
  // STAGE 3: INTERACTIVE TEASER ("WILL YOU OPEN YOUR GIFT?")
  // ==========================================================================
  initStage3Teaser() {
    if (!this.btnYes || !this.btnNo) return;

    // YES Button advances to Stage 4
    this.btnYes.addEventListener("click", () => {
      sound.playSuccess();
      fireConfetti();
      this.switchStage(4);
    });

    // NO Button evasive dodge & Shinchan pleading reaction
    const dodgeButton = () => {
      sound.playKeypress();
      // Switch mascot to pleading GIF
      if (this.teaserMascot) {
        this.teaserMascot.src = "/assets/shinchan-pleading.gif";
      }
      if (this.mascotSpeech) {
        this.mascotSpeech.textContent = "Shinchan: Awww Jeni, pretty please don't say no! Abishek prepared this with so much love! 🥺";
      }

      // Calculate random translation within bounds
      const randomX = (Math.random() - 0.5) * 220;
      const randomY = (Math.random() - 0.5) * 120;
      this.btnNo.style.transform = `translate(${randomX}px, ${randomY}px) scale(0.9)`;
    };

    this.btnNo.addEventListener("mouseenter", dodgeButton);
    this.btnNo.addEventListener("click", dodgeButton);
    this.btnNo.addEventListener("touchstart", (e) => {
      dodgeButton();
    }, { passive: true });

    // Hesitation detector: switches GIF if user hesitates
    let hesitationTimer = null;
    let hesitationStep = 0;

    const resetHesitation = () => {
      clearTimeout(hesitationTimer);
      hesitationTimer = setTimeout(() => {
        if (this.currentStage === 3) {
          hesitationStep = (hesitationStep + 1) % 3;
          if (hesitationStep === 1) {
            if (this.teaserMascot) this.teaserMascot.src = "/assets/shinchan-excited.gif";
            if (this.mascotSpeech) this.mascotSpeech.textContent = "Shinchan: What are you waiting for, Jeni?! It's your special birthday! 🌟";
          } else if (hesitationStep === 2) {
            if (this.teaserMascot) this.teaserMascot.src = "/assets/shinchan-dance.gif";
            if (this.mascotSpeech) this.mascotSpeech.textContent = "Shinchan: Let's party, Jeni! Click YES to see Abishek's gift boxes! 💃";
          }
        }
      }, 4000);
    };

    if (this.teaserCard) {
      this.teaserCard.addEventListener("mousemove", resetHesitation);
      resetHesitation();
    }

    // Interactive Curved Header react
    if (this.archedHeader) {
      this.archedHeader.addEventListener("mousemove", (e) => {
        const rect = this.archedHeader.getBoundingClientRect();
        const offsetX = (e.clientX - rect.left - rect.width / 2) / 25;
        this.archedHeader.style.transform = `scale(1.03) rotate(${offsetX}deg)`;
      });
      this.archedHeader.addEventListener("mouseleave", () => {
        this.archedHeader.style.transform = `scale(1) rotate(0deg)`;
      });
    }
  }

  // ==========================================================================
  // STAGE 4: THREE FLOATING MYSTERY GIFT BOXES & MODALS
  // ==========================================================================
  initStage4Modals() {
    // Box 1 -> Clothesline Modal
    const box1 = document.getElementById("box-card-1");
    if (box1) {
      box1.addEventListener("click", () => this.openModal(this.modalClothesline));
      box1.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") this.openModal(this.modalClothesline);
      });
    }

    // Box 2 -> Cake Modal
    const box2 = document.getElementById("box-card-2");
    if (box2) {
      box2.addEventListener("click", () => this.openModal(this.modalCake));
      box2.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") this.openModal(this.modalCake);
      });
    }

    // Box 3 -> Letter Modal
    const box3 = document.getElementById("box-card-3");
    if (box3) {
      box3.addEventListener("click", () => {
        this.openModal(this.modalLetter);
        this.startTypewriter();
      });
      box3.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          this.openModal(this.modalLetter);
          this.startTypewriter();
        }
      });
    }

    // Modal Close Buttons
    document.querySelectorAll(".modal-close-btn").forEach((btn) => {
      btn.addEventListener("click", () => this.closeAllModals());
    });

    // Close when clicking modal backdrop outside container
    [this.modalClothesline, this.modalCake, this.modalLetter].forEach((modal) => {
      if (modal) {
        modal.addEventListener("click", (e) => {
          if (e.target === modal) this.closeAllModals();
        });
      }
    });

    this.initClotheslineGallery();
    this.initCakeCandles();
    this.initTypewriterLetter();
  }

  openModal(modal) {
    if (!modal) return;
    this.closeAllModals();
    modal.classList.add("active");
    sound.playSuccess();
    if (modal === this.modalClothesline && typeof this.resetClotheslineView === "function") {
      this.resetClotheslineView();
    }
  }

  closeAllModals() {
    [this.modalClothesline, this.modalCake, this.modalLetter].forEach((modal) => {
      if (modal) modal.classList.remove("active");
    });
    sound.playKeypress();
  }

  // ==========================================================================
  // BOX 1: HANGING POLAROID CLOTHESLINE GALLERY
  // ==========================================================================
  initClotheslineGallery() {
    const track = document.getElementById("clothesline-track");
    const items = document.querySelectorAll(".polaroid-hang-item");
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");
    const counter = document.getElementById("gallery-counter");
    let activeIndex = 0;

    const triggerSway = (item) => {
      if (!item) return;
      item.classList.remove("swaying");
      void item.offsetWidth; // Force CSS reflow
      item.classList.add("swaying");
    };

    const updateCounter = () => {
      if (counter) {
        counter.textContent = `Photo ${activeIndex + 1} of ${items.length}`;
      }
    };

    const scrollToPhoto = (index, withSway = true) => {
      activeIndex = Math.max(0, Math.min(items.length - 1, index));
      if (items[activeIndex]) {
        items[activeIndex].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        updateCounter();
        if (withSway) {
          triggerSway(items[activeIndex]);
          sound.playTick();
        }
      }
    };

    this.resetClotheslineView = () => {
      setTimeout(() => {
        scrollToPhoto(0, true);
      }, 100);
    };

    // Pendulum sway physics on direct item tap or click
    items.forEach((item, idx) => {
      item.addEventListener("click", () => {
        activeIndex = idx;
        triggerSway(item);
        sound.playTick();
        updateCounter();
        item.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        scrollToPhoto(activeIndex - 1, true);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        scrollToPhoto(activeIndex + 1, true);
      });
    }

    // Keyboard arrow navigation when clothesline modal is open
    window.addEventListener("keydown", (e) => {
      if (!this.modalClothesline || !this.modalClothesline.classList.contains("active")) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToPhoto(activeIndex - 1, true);
      } else if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        scrollToPhoto(activeIndex + 1, true);
      }
    });

    // Sync active counter during touch swipe / scroll
    if (track) {
      let scrollTimeout;
      track.addEventListener("scroll", () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
          let closestIdx = 0;
          let minDistance = Infinity;

          items.forEach((item, i) => {
            const rect = item.getBoundingClientRect();
            const itemCenter = rect.left + rect.width / 2;
            const dist = Math.abs(trackCenter - itemCenter);
            if (dist < minDistance) {
              minDistance = dist;
              closestIdx = i;
            }
          });

          if (closestIdx !== activeIndex) {
            activeIndex = closestIdx;
            updateCounter();
          }
        }, 80);
      }, { passive: true });
    }
  }

  // ==========================================================================
  // BOX 2: INTERACTIVE BIRTHDAY CAKE & CANDLE BLOWOUT
  // ==========================================================================
  // ==========================================================================
  // BOX 2: CUTE INTERACTIVE BIRTHDAY CAKE, SHINCHAN COMPANION & WISH CAPSULE
  // ==========================================================================
  initCakeCandles() {
    const candleUnits = document.querySelectorAll(".candle-unit");
    const label = document.getElementById("candle-count-label");
    const banner = document.getElementById("wish-celebration-banner");
    const btnBlowAll = document.getElementById("btn-blow-all");
    const btnRelight = document.getElementById("btn-relight");
    const btnMusicBox = document.getElementById("btn-music-box");

    // Shinchan Mascot Elements
    const shinchanAvatar = document.getElementById("shinchan-gift-avatar");
    const shinchanSpeech = document.getElementById("shinchan-cake-speech");
    const shinchanText = document.getElementById("shinchan-cake-text");

    // Toppings Bar Elements
    const toppingChips = document.querySelectorAll(".topping-chip[data-topping]");
    const btnClearToppings = document.getElementById("btn-clear-toppings");
    const toppingsLayerTop = document.getElementById("toppings-layer-top");
    const toppingsLayerBottom = document.getElementById("toppings-layer-bottom");

    // Floating Balloons
    const balloons = document.querySelectorAll(".cute-balloon");

    // Wish Capsule Elements
    const wishPills = document.querySelectorAll(".wish-pill-btn");
    const wishInput = document.getElementById("wish-custom-input");
    const btnCastWish = document.getElementById("btn-cast-wish");
    const wishConfirmedCard = document.getElementById("wish-confirmed-card");
    const confirmedQuote = document.getElementById("confirmed-wish-quote");

    // -------------------------------------------------------------
    // 1. Candles Blowout & Celebration Logic
    // -------------------------------------------------------------
    const updateCandlesLabel = () => {
      const litCount = document.querySelectorAll(".candle-unit.lit").length;
      this.candlesLit = litCount;
      if (label) {
        label.textContent = `Candles glowing: ${litCount} / 7`;
      }

      if (litCount === 0 && banner) {
        banner.classList.add("active");
        sound.playFanfare();
        getConfettiEngine().celebrateVaultUnlock(document.getElementById("cake-display-area"));
        
        // Also update Shinchan's dialogue enthusiastically!
        if (shinchanText) {
          shinchanText.textContent = "Shinchan: YAHOOO! All 7 candles blown out! 7 billion blessings from Abishek are officially activated! 🥳✨";
        }
      } else if (banner) {
        banner.classList.remove("active");
      }
    };

    // Individual candle tap to blow out
    candleUnits.forEach((candle) => {
      candle.addEventListener("click", () => {
        if (candle.classList.contains("lit")) {
          sound.playBlowout();
          candle.classList.remove("lit");
          candle.classList.add("extinguished", "blowout");
          updateCandlesLabel();
        }
      });
    });

    // Blow all candles at once
    const blowAll = () => {
      sound.playBlowout();
      candleUnits.forEach((candle) => {
        candle.classList.remove("lit");
        candle.classList.add("extinguished", "blowout");
      });
      updateCandlesLabel();
    };

    // Relight candles
    const relight = () => {
      sound.playKeypress();
      candleUnits.forEach((candle) => {
        candle.classList.remove("extinguished", "blowout");
        candle.classList.add("lit");
      });
      updateCandlesLabel();
    };

    if (btnBlowAll) btnBlowAll.addEventListener("click", blowAll);
    if (btnRelight) btnRelight.addEventListener("click", relight);

    // -------------------------------------------------------------
    // 2. Cute Shinchan Mascot Messages from Abishek
    // -------------------------------------------------------------
    const cuteMessages = [
      "Jeni! Abishek baked this cake with 100% pure love and infinite sweetness! Make your secret wish before blowing out the candles! 🎂✨",
      "Shinchan: Abishek whispered to me that Jeni is the sweetest angel in the entire galaxy! 🌸💖",
      "Shinchan: 7 candles blown = 7 million hugs and kisses guaranteed from your hubby! 🥰",
      "Shinchan: Jeni, your gorgeous smile makes all the birthday stars sparkle twice as bright! ✨",
      "Shinchan: Abishek told me you get infinite wishes today! Can I please have a big slice of chocolate cake? 🍰🍫",
      "Shinchan: Happy Birthday Queen Jeni! You and Abishek are the absolute cutest couple ever! 💑💍"
    ];
    let messageIndex = 0;

    const cycleShinchanMessage = () => {
      sound.playCuteChime();
      messageIndex = (messageIndex + 1) % cuteMessages.length;
      if (shinchanAvatar) {
        shinchanAvatar.style.transform = "scale(1.2) rotate(10deg)";
        setTimeout(() => {
          shinchanAvatar.style.transform = "";
        }, 300);
      }
      if (shinchanText) {
        shinchanText.style.opacity = "0";
        setTimeout(() => {
          shinchanText.textContent = cuteMessages[messageIndex];
          shinchanText.style.opacity = "1";
        }, 150);
      }
    };

    if (shinchanAvatar) shinchanAvatar.addEventListener("click", cycleShinchanMessage);
    if (shinchanSpeech) shinchanSpeech.addEventListener("click", cycleShinchanMessage);

    // -------------------------------------------------------------
    // 3. Cute Cake Decorator Toppings Bar
    // -------------------------------------------------------------
    const toppingEmojis = {
      strawberry: "🍓",
      choco: "🍫",
      blossom: "🌸",
      sparkle: "⭐",
      cherry: "🍒"
    };

    toppingChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const type = chip.getAttribute("data-topping");
        const emoji = toppingEmojis[type] || "🍓";
        sound.playCuteChime();

        // Randomly pick top or bottom tier
        const targetTier = Math.random() > 0.4 ? toppingsLayerBottom : toppingsLayerTop;
        if (!targetTier) return;

        const toppingSpan = document.createElement("span");
        toppingSpan.className = "dropped-topping";
        toppingSpan.textContent = emoji;
        toppingSpan.title = "Click to remove topping";

        // Position within realistic tier bounds
        const isBottom = targetTier === toppingsLayerBottom;
        const leftPercent = isBottom ? 15 + Math.random() * 70 : 15 + Math.random() * 70;
        const topPercent = isBottom ? 20 + Math.random() * 55 : 20 + Math.random() * 55;

        toppingSpan.style.left = `${leftPercent}%`;
        toppingSpan.style.top = `${topPercent}%`;

        toppingSpan.addEventListener("click", (e) => {
          e.stopPropagation();
          sound.playPop();
          toppingSpan.remove();
        });

        targetTier.appendChild(toppingSpan);

        // Limit total toppings on tier to prevent overflow
        if (targetTier.children.length > 12) {
          targetTier.firstElementChild.remove();
        }
      });
    });

    if (btnClearToppings) {
      btnClearToppings.addEventListener("click", () => {
        sound.playPop();
        if (toppingsLayerTop) toppingsLayerTop.innerHTML = "";
        if (toppingsLayerBottom) toppingsLayerBottom.innerHTML = "";
      });
    }

    // -------------------------------------------------------------
    // 4. Cute Interactive Floating Balloons
    // -------------------------------------------------------------
    balloons.forEach((balloon) => {
      balloon.addEventListener("click", (e) => {
        sound.playCuteChime();
        balloon.style.transform = "translateY(-24px) scale(1.25) rotate(10deg)";
        setTimeout(() => {
          balloon.style.transform = "";
        }, 400);

        const rect = balloon.getBoundingClientRect();
        getConfettiEngine().burst({
          originX: rect.left + rect.width / 2,
          originY: rect.top + rect.height / 2,
          count: 24,
          speedMin: 4,
          speedMax: 12,
          gravity: 0.22,
          shapes: ["heart", "star"]
        });
      });
    });

    // -------------------------------------------------------------
    // 5. Twinkling Music Box Melody
    // -------------------------------------------------------------
    let isMusicPlaying = false;
    if (btnMusicBox) {
      btnMusicBox.addEventListener("click", () => {
        if (!isMusicPlaying) {
          isMusicPlaying = true;
          btnMusicBox.classList.add("playing");
          btnMusicBox.textContent = "🎶 Music Box Playing... 🎵";
          sound.playBirthdayMusicBox(() => {
            isMusicPlaying = false;
            btnMusicBox.classList.remove("playing");
            btnMusicBox.textContent = "🎵 Twinkling Music Box";
          });
        } else {
          sound.stopBirthdayMusicBox();
          isMusicPlaying = false;
          btnMusicBox.classList.remove("playing");
          btnMusicBox.textContent = "🎵 Twinkling Music Box";
        }
      });
    }

    // -------------------------------------------------------------
    // 6. Magic Wish Capsule / Jar Logic
    // -------------------------------------------------------------
    const sealWish = (wishText) => {
      const cleanWish = (wishText || "").trim() || "Midnight ice cream adventures & infinite giggles with Abishek 🍦💖";
      sound.playWishBell();
      sound.playSuccess();

      // Confetti burst right over the jar
      const jarBox = document.getElementById("cute-wish-capsule-box");
      if (jarBox) {
        const rect = jarBox.getBoundingClientRect();
        getConfettiEngine().burst({
          originX: rect.left + rect.width / 2,
          originY: rect.top + 60,
          count: 65,
          speedMin: 6,
          speedMax: 16,
          shapes: ["heart", "star", "ribbon"]
        });
      }

      if (confirmedQuote) {
        confirmedQuote.textContent = `"${cleanWish}"`;
      }
      if (wishConfirmedCard) {
        wishConfirmedCard.classList.remove("active");
        void wishConfirmedCard.offsetWidth; // Force reflow
        wishConfirmedCard.classList.add("active");
        wishConfirmedCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    };

    wishPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const wishVal = pill.getAttribute("data-wish");
        if (wishInput) wishInput.value = wishVal;
        sealWish(wishVal);
      });
    });

    if (btnCastWish) {
      btnCastWish.addEventListener("click", () => {
        const wishVal = wishInput ? wishInput.value : "";
        sealWish(wishVal);
      });
    }

    if (wishInput) {
      wishInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          sealWish(wishInput.value);
        }
      });
    }
  }

  // ==========================================================================
  // BOX 3: 3D POLAROID & LIVE TYPEWRITER LETTER
  // ==========================================================================
  initTypewriterLetter() {
    const stage3D = document.getElementById("polaroid-3d-stage");
    const card3D = document.getElementById("polaroid-3d-card");
    const btnSkip = document.getElementById("btn-skip-typing");
    const btnRestart = document.getElementById("btn-restart-typing");

    // 3D Tilt perspective tracking on mousemove
    if (stage3D && card3D) {
      stage3D.addEventListener("mousemove", (e) => {
        const rect = stage3D.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rotateX = -(y / 15);
        const rotateY = x / 15;
        card3D.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      stage3D.addEventListener("mouseleave", () => {
        card3D.style.transform = `rotateY(-8deg) rotateX(6deg)`;
      });
    }

    if (btnSkip) {
      btnSkip.addEventListener("click", () => this.skipTypewriter());
    }

    if (btnRestart) {
      btnRestart.addEventListener("click", () => this.startTypewriter());
    }
  }

  startTypewriter() {
    const textBody = document.getElementById("typewriter-text-body");
    const cursor = document.getElementById("typewriter-cursor");
    const seal = document.getElementById("letter-seal-footer");
    const typingIndicator = document.getElementById("typing-indicator");

    if (!textBody) return;
    clearInterval(this.typingInterval);
    this.isTyping = true;

    textBody.innerHTML = "";
    if (seal) seal.classList.remove("visible");
    if (cursor) cursor.style.display = "inline-block";
    if (typingIndicator) typingIndicator.style.display = "flex";

    const fullText = LETTER_SECTIONS.join("\n\n");
    let charIndex = 0;

    this.typingInterval = setInterval(() => {
      if (charIndex < fullText.length) {
        const char = fullText[charIndex];
        textBody.textContent += char;
        charIndex++;

        // Subtle keystroke sound
        if (charIndex % 3 === 0) {
          sound.playTypewriter();
        }

        // Auto-scroll parchment
        const container = document.getElementById("typewriter-scroll-container");
        if (container) {
          container.scrollTop = container.scrollHeight;
        }
      } else {
        clearInterval(this.typingInterval);
        this.isTyping = false;
        if (seal) seal.classList.add("visible");
        if (typingIndicator) typingIndicator.style.display = "none";
      }
    }, 28);
  }

  skipTypewriter() {
    clearInterval(this.typingInterval);
    this.isTyping = false;

    const textBody = document.getElementById("typewriter-text-body");
    const seal = document.getElementById("letter-seal-footer");
    const typingIndicator = document.getElementById("typing-indicator");

    if (textBody) {
      textBody.textContent = LETTER_SECTIONS.join("\n\n");
    }
    if (seal) seal.classList.add("visible");
    if (typingIndicator) typingIndicator.style.display = "none";
    sound.playSuccess();
  }

  // ==========================================================================
  // PHYSICAL KEYBOARD SHORTCUTS
  // ==========================================================================
  initKeyboardShortcuts() {
    window.addEventListener("keydown", (e) => {
      // Escape closes lightbox or any open modal
      if (e.key === "Escape") {
        if (this.photoLightboxModal && this.photoLightboxModal.classList.contains("active")) {
          this.closeLightbox();
          return;
        }
        this.closeAllModals();
        return;
      }

      // Lightbox arrow navigation
      if (this.photoLightboxModal && this.photoLightboxModal.classList.contains("active")) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          this.currentPhotoIndex = (this.currentPhotoIndex - 1 + 4) % 4;
          this.updateLightboxUI(this.currentPhotoIndex);
          sound.playKeypress();
          return;
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          this.currentPhotoIndex = (this.currentPhotoIndex + 1) % 4;
          this.updateLightboxUI(this.currentPhotoIndex);
          sound.playKeypress();
          return;
        }
      }

      // Stage 1: Space or Enter triggers instant reveal
      if (this.currentStage === 1 && !this.isRevealed) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          sound.playPop();
          this.triggerMidnightReveal();
          return;
        }
      }

      // Stage 2: PIN Entry Keycodes
      if (this.currentStage === 2) {
        if (/^[0-9]$/.test(e.key)) {
          // Physical number press displays random unrepeated photo inside that key
          this.handleNumberKeyPress(e.key);
        } else if (e.key === "Backspace") {
          this.deletePinDigit();
        } else if (e.key === "Enter") {
          this.verifyPasscode();
        }
      }

      // Box 1 (Clothesline) Modal navigation
      if (this.modalClothesline && this.modalClothesline.classList.contains("active")) {
        const nextBtn = document.getElementById("gallery-next");
        const prevBtn = document.getElementById("gallery-prev");
        if (e.key === "ArrowRight" && nextBtn) nextBtn.click();
        if (e.key === "ArrowLeft" && prevBtn) prevBtn.click();
        if (e.key === " " && nextBtn) {
          e.preventDefault();
          nextBtn.click();
        }
      }

      // Box 2 (Cake) Modal: Space or Enter blows out all candles
      if (this.modalCake && this.modalCake.classList.contains("active")) {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          const btnBlowAll = document.getElementById("btn-blow-all");
          if (btnBlowAll) btnBlowAll.click();
        }
      }
    });
  }
}

// ==========================================================================
// APPLICATION INITIALIZATION ON DOM READY
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  new AmbientCanvas("ambient-canvas");
  new CursorSparkles("cursor-trail-canvas");
  getConfettiEngine(); // Prepare celebratory canvas confetti engine
  new SecretBirthdayApp();
});
