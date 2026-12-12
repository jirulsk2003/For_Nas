// === CONFIGURATION ===
const CORRECT_PASS = "1011";
// December 8, 2026 at 8:57:00 AM
const START_TIME = new Date("2026-12-08T08:57:00").getTime();
const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // Replace with your 10-digit number after 91

const NORMAL_VOLUME = 0.65;
const DUCKED_VOLUME = 0.12;

const PLAYLIST = [
  { title: "Track 1/2: Abar Phire Ele", src: "song1.mp3" },
  { title: "Track 2/2: Tomake Chai", src: "song2.mp3" }
];

// === ALL 40 PAGES CONTENT ===
const PAGES = [
  {
    chapter: "Chapter 1 • Beginning",
    emoji: "🕊️",
    title: "A Quiet Space Just For You, Nas 🤍",
    body: "Nas, ei page-gulo-te kono chap nei, kono tarahuro nei ✨\n\nEkdom shanto mone, aaste aaste ekta ekta kore dekho 🌸\n\nKono jor korbo na—shudhu amar moner bhetorer kotha-gulo tomake bujhate chai 🌙🤍"
  },
  {
    chapter: "Chapter 1 • Missing You",
    emoji: "🥺",
    title: "Ami Miss Korchi Khub, Nas 🥺💔",
    body: "Sotti kore bolchi Nas, ami miss korchi khub 🥺💔\n\nTomar kotha, tomar hashi, tomar sathe normal kotha-barta—shobkichu khub miss korchi 🌧️🤍\n\nDin-er por din kemon jeno ek-rakhom lage, tomar absence-ta bhetore bhetore khub feel hoy 😔✨"
  },
  {
    chapter: "Chapter 1 • Honesty",
    emoji: "🌙",
    title: "Kono Bahana Nei, Shudhu Sotti Kotha 🤍",
    body: "Ami ekhane kono ojuhat dite ba nijer kothar justify korte ashini 🙏✨\n\nJokhon dujon manush-er majhe gap toiri hoy, tokhon bujhte para jay ke kar life-e koto-ta jayga niye ache 💫🤍\n\nAmar life-e tomar jayga-ta emon ekta jayga, jekhane nirobota amar kache khub bhari lage 🥺🌙"
  },
  {
    chapter: "Chapter 1 • Confession",
    emoji: "🤍",
    title: "Ami Tomake Khub Bhalobashi, Nas ❤️✨",
    body: "I don't understand anything without you—eta kono kothar kotha na, amar sotti-karer feeling ❤️🥺\n\nTomake chara, tomar kotha na shune, tomake na dekhe amar mon-ta thikmoto thakte pare na 💔🤍\n\nRag thakuk ba abhiman thakuk, amar bhetore tomar proti bhalobasha-ta ek-tuku-o komeni ✨💖"
  },
  {
    chapter: "Chapter 1 • Our Bond",
    emoji: "✨",
    title: "Ami Jani Tumi-o Amake Bhalobasho 🤍🌸",
    body: "Aj tumi rag kore acho, abhiman kore acho—ar ami setar karon-o bujhi 🥺🌧️\n\nKintu ami eta-o jani je amader majher bond-ta ekdin-er na, ar eto sohoje shesh hoye jawar moto-o na 💫🤍\n\nTomar abhiman-er niche-o je kheyali mon-ta ache, ami seta-ke respect kori 🌸❤️"
  },

  // Chapter 2: Voice & Video
  {
    chapter: "Chapter 2 • My Voice",
    emoji: "🎙️",
    title: "Amar Voice Note-Ta Ektu Shono 🎧🤍",
    body: "Lekha-r cheyeo nijer golar swor-e moner kotha-gulo bolle hoyto tumi aro kachhe feel korte parbe 🥺🎶\n\nNiche voice note-ta play koro—background song off hobe na, shudhu ektu kom volume-e cholte thakbe jate amar kotha-gulo tumi clean shunte pao ✨🤍",
    type: "audio"
  },
  {
    chapter: "Chapter 2 • Sincerity",
    emoji: "💭",
    title: "Voice Note-Er Porer Kotha 🌙🥺",
    body: "Oi kotha-gulo bolte giye amar bhetor-ta aro beshi bhari hoye gechilo 💔😔\n\nTumi jokhon chup thako, tokhon bujhi tomar kotha-gulo amar kache koto-ta daami chilo 🤍✨\n\nI just want you to know—every single word came straight from my heart ❤️🕊️"
  },
  {
    chapter: "Chapter 2 • For You",
    emoji: "🎬",
    title: "Tomar Jonno Ekta Video 🎥🤍",
    body: "Ei video-ta ami shudhu tomar jonnoi baniyechi 🥺✨\n\nKono drama ba overacting chara, amar ja feeling—setai ekhane rakha ache 🌸❤️\n\nVideo play korleo song bondho hobe na, shudhu aaste kore bajte thakbe. Dekho jokhon mon chay 🌙💫",
    type: "video"
  },

  // Chapter 3: Little Moments Memory Cards
  {
    chapter: "Chapter 3 • Little Moments",
    emoji: "🌸",
    title: "Moment 1: Shuru-r Oi Shohoj Din-Gulo 🌸✨",
    body: "Mone pore jokhon amader kotha-gulo kono hesitation chara emon natural-bhabe choltо? 😊🤍\n\nKono overthinking chilo na, kono distance chilo na 🌿✨\n\nShudhu dujon manush-er kotha ar ekta shanto warmth chilo 🕊️❤️"
  },
  {
    chapter: "Chapter 3 • Little Moments",
    emoji: "💬",
    title: "Moment 2: Kothay Kothay Shomoy Bhule Jawa 💬⏳",
    body: "Ager din-gulo-te tomar sathe kotha bolte bolte kokhon je ghontar por ghonta kete jeto, bujhtei partam na 😊✨\n\nAaj ek-ekta minute keno jeno emon dhir-bhabe katche 🥺💔\n\nTomar sathe kotha bolar shomoy-gulo khub miss korchi 🤍🌙"
  },
  {
    chapter: "Chapter 3 • Little Moments",
    emoji: "😊",
    title: "Moment 3: Tomar Oi Mishti Hashi 😊🌸",
    body: "Tomar hashi-ta emon ekta jinish ja amar puro din-er klanti-ke nimeshei dhur kore dito ✨💖\n\nAmar jonno tomar mukh-er oi hashi-ta hariye jacche—eta bhabtei shobcheye beshi kosto hoy 🥺💔\n\nTumi abar hasle shob kemon jeno thik hoye jeto 🤍🌟"
  },
  {
    chapter: "Chapter 3 • Little Moments",
    emoji: "🫂",
    title: "Moment 4: Chotto Chotto Care & Kotha 🫂🤍",
    body: "Din-er majhe tomar khobor neowa, kheyecho kina jiggesh kora, chotto chotto kotha-e khunsuti—eigulo chilo amar din-er shobcheye priyo part 🌸✨\n\nAj eigulo-i shobcheye beshi miss korchi 🥺❤️\n\nTomar chotto chotto care-ta ekhon khub dorkar 🤍🌙"
  },
  {
    chapter: "Chapter 3 • Little Moments",
    emoji: "🌟",
    title: "Keno Ei Smriti-Gulo Aaj-o Dami 🌟💖",
    body: "Ekta bhul ba ekta kharap somoy amader purono bhalo moment-gulo-ke muche dite pare na ✨🤍\n\nOigulo-i proman kore je amader majher feeling-ta sotti chilo ❤️🕊️\n\nAmi chai sei bhalo din-gulo abar fire asuk 🌸🌙"
  },

  // Chapter 4: Missing You & Deep Attachment
  {
    chapter: "Chapter 4 • Deep Attachment",
    emoji: "💔",
    title: "Tomake Chara Thaka Khub Kothin 💔🥺",
    body: "Ami sotti-i bolchi—tomake chara thakte amar ekdom bhalo lagche na 😔💔\n\nJibon-e shob thakleo, jekhane tomar jayga chilo sekhane ekta boro fanka toiri hoye geche 🌧️🤍\n\nPlease emon dure theko na Nas 🥺❤️"
  },
  {
    chapter: "Chapter 4 • Silence",
    emoji: "⏳",
    title: "Nirob Ghonta-Gulo Khub Bhari Lage ⏳🤍",
    body: "Time joto agacche, amar bhetorer miss korar feeling-ta toto beshi gahoro hocche 🥺🕰️\n\nBar bar phone-er screen-er dike takiye thaka, ekta chotto kothar asha—eta-i ekhon protidiner routine 🌙💔\n\nTomake khub miss korchi jaan ✨🤍"
  },
  {
    chapter: "Chapter 4 • Presence",
    emoji: "🍃",
    title: "Tomar Presence-Ta Khub Miss Korchi 🍃🥺",
    body: "Shudhu boro boro kotha na, tomar thaka-ta, tomar reaction, tomar kothar dhoron—shobkichu-i amar kache khub miss hocche 🌸🤍\n\nAger moto ekta normal feeling abar khub dorkar 🕊️❤️"
  },
  {
    chapter: "Chapter 4 • Your Voice",
    emoji: "🎶",
    title: "Tomar Golar Swor Shunar Akuti 🎶🤍",
    body: "Ager moto jokhon tumi nijer bhabe kotha bolte, oi voice-ta shunte amar khub ichche kore 🥺🎧\n\nKono chap na diye shudhu bolbo—tomar kotha shunar opekkhay achi ✨💖"
  },
  {
    chapter: "Chapter 4 • Attachment",
    emoji: "❤️",
    title: "Durottwo Holeo Attachment Ek-I Ache ❤️🔒",
    body: "Kotha bondho thakleo moner bhetorer attachment emon jinish ja ekdin-e sesh hoy na 🤍✨\n\nTumi rag kore thakleo, amar bhetore tomar jonno care ar bhalobasha-ta ek-tuku-o komeni 🥺❤️\n\nAmi tomake aager motoi bhalobashi 🌸"
  },
  {
    chapter: "Chapter 4 • Irreplaceable",
    emoji: "💎",
    title: "Tomar Jayga-Ta Keu Nite Parbe Na 💎🤍",
    body: "Amar life-e tomar jayga-ta ekdom alada ar unique ✨🌙\n\nOi jayga-ta konodin kono kichu diye puron hobe na 💔🤍\n\nTumi amar kache sotti-i khub special, Nas ❤️🌸"
  },

  // Chapter 5: Anger, Abhiman & Hold to Melt
  {
    chapter: "Chapter 5 • Understanding You",
    emoji: "🌧️",
    title: "Tomar Rag Ar Abhiman-Ke Respect Kori 🌧️🤍",
    body: "Tumi je rag kore acho, abhiman kore acho—ami seta-ke choto kore dekhchi na 🥺🙏\n\nTomar mon-e chot legeche, tai tumi dure shore gecho 💔✨\n\nTomar self-respect ar tomar feeling-er dam amar kache onek beshi 🤍🌸"
  },
  {
    chapter: "Chapter 5 • Interactive",
    emoji: "❄️",
    title: "Hold To Melt The Cold Silence ❄️🔥",
    body: "Abhiman-er borof-ta jome gele kotha bolte-o boro kothin lage 🥺❄️\n\nNiche button-ta kichu second hold kore dhoro—dekho bhetorer warmth-ta ki bole 🤍✨",
    type: "melt"
  },
  {
    chapter: "Chapter 5 • Gentle Plea",
    emoji: "🙏",
    title: "Tumi Amar Kotha-Ta Ekbar Shono 🙏🥺",
    body: "Rag-er mathay shobkichu sesh kore dio na please 🥺💔\n\nEkbar shanto mone amar kotha-ta shono—ami sotti-i tomake kono kosto dite chai ni 🤍🙏\n\nAmar moner kotha-ta bujhar chesta koro ekbar ✨❤️"
  },
  {
    chapter: "Chapter 5 • Come Back",
    emoji: "🤍",
    title: "Abhiman Komiye Amar Kache Fire Esho 🤍🥺",
    body: "Tumi amar kache fire esho please 🥺❤️\n\nRag ar abhiman-ta ektu komiye ager moto amar sathe kotha bolo 🌸✨\n\nTomake chara amar kichu-i thikmoto cholche na—ami miss korchi khub 💔🤍"
  },
  {
    chapter: "Chapter 5 • Love Over Ego",
    emoji: "🕊️",
    title: "Jibon-Er Cheye Jid Boro Na 🕊️🤍",
    body: "Tomar sathe kono ego ba jid rakhar kono mane-i hoy na ✨🌿\n\nTomar shanti ar tomar hashi-i amar kache shobcheye boro ❤️😊"
  },

  // Chapter 6: Big Apology Letter
  {
    chapter: "Chapter 6 • Apology Letter (1/5)",
    emoji: "📜",
    title: "Apology Letter — Nijer Bhul Shikar 📜🤍",
    body: "Dear Nas 💌,\n\nEi letter-ta ami kono ojuhat chara likhchi 🥺🙏\n\nJa hoyeche, tar jonno amar kotha ba bhul-er day ami nijer uporei nichhi 💔\n\nTumi bhalo-basha ar care pabar joggo chhile, ar sekhane amar bhul-e tomar mon kharap hoyeche—etar jonno ami dil-se khub sorry 🥺🤍"
  },
  {
    chapter: "Chapter 6 • Apology Letter (2/5)",
    emoji: "🥀",
    title: "Apology Letter — Tomar Kosto-r Bhari Bhoy 🥀💔",
    body: "Jake ami shobcheye beshi agle rakhte chai, amar jonnoi tar mon-e kosto eseche—ei kotha-ta amar bhetore khub bhari hoye ache 💔🥺\n\nShomoy-ta jodi pichone niye jete partam, tahole aro onek shanto ar somvedonshil bhabe kotha boltam 🌙🤍"
  },
  {
    chapter: "Chapter 6 • Apology Letter (3/5)",
    emoji: "🛡️",
    title: "Apology Letter — Agamir Ongikar 🛡️🤍",
    body: "Shudhu 'sorry' bole sesh korbo na—ami nijer bhul theke shikhte chai ✨🙏\n\nBhabishyote tomar mon, tomar self-respect ar tomar mental peace-ke ami shobshomoy shobar age rakhbo 🤍💖\n\nAr konodin emon kichu korbo na ja tomar chokhe jol ane 🥺🕊️"
  },
  {
    chapter: "Chapter 6 • Apology Letter (4/5)",
    emoji: "🤲",
    title: "Apology Letter — Khoma-r Naya Prarthona 🤲🤍",
    body: "Ami jani abhiman bhangte shomoy lage, ar ami tomar upor kono chap dichi na 🌸🙏\n\nShudhu ekta chotto chance chai—jodi tumi rag-ta ektu komiye amake shudre neowar shujog dao 🥺✨"
  },
  {
    chapter: "Chapter 6 • Apology Letter (5/5)",
    emoji: "💌",
    title: "Apology Letter — Moner Shesh Kotha 💌❤️",
    body: "Joto-tai shomoy laguk, amar bhalobasha ar amar wait kora-ta shanto ar sotti thakbe 🤍✨\n\nTomar rag komar opekkhay 🥺🌸,\n— Jia 🤍"
  },

  // Chapter 7: Three Soft Wish Envelopes
  {
    chapter: "Chapter 7 • Wish 1 of 3",
    emoji: "✉️",
    title: "Amar Chotto Wish — #1 ✉️🤍",
    body: "Envelope-ta tap kore dekho amar prothom chotto icche-ta ki 🥺✨",
    type: "envelope",
    secret: "Wish 1: Rag-ta ektu komle shudhu ekta chotto message dio—bhalobasha niye opekkha korbo 🤍💌"
  },
  {
    chapter: "Chapter 7 • Wish 2 of 3",
    emoji: "✉️",
    title: "Amar Chotto Wish — #2 ✉️🎶",
    body: "Envelope-ta tap kore dekho amar ditiyo icche-ta ki 🥺🌸",
    type: "envelope",
    secret: "Wish 2: Ager moto ekbar tomar golar swor-ta shunar khub icche ache, kono tension chara 🎶🤍"
  },
  {
    chapter: "Chapter 7 • Wish 3 of 3",
    emoji: "✉️",
    title: "Amar Chotto Wish — #3 ✉️⏳",
    body: "Envelope-ta tap kore dekho amar tritiyo icche-ta ki 🥺✨",
    type: "envelope",
    secret: "Wish 3: Tumi shanto hole ager moto ektu shomoy deowa, notun kore bhalo thakar chesta 🌸❤️"
  },
  {
    chapter: "Chapter 7 • Zero Pressure",
    emoji: "🌊",
    title: "Tomar Nijer Shomoy Nao 🌊🕊️",
    body: "Eigulo kono demand na—shudhu moner bhetorer chotto asha 🤍✨\n\nTumi jokhon nijer moto kore thik feel korbe, tokhon-i 🌸🌙"
  },

  // Chapter 8: Final Closing & One-Tap Reply
  {
    chapter: "Chapter 8 • Always Caring",
    emoji: "🌷",
    title: "Tumi Nijer Kheyal Rekho 🌷🤍",
    body: "Amader kotha hok ba na hok, tumi nijer kheyal rekho, thikmoto kheye niyo ar nijer mon-ke shanto rekho 🌸✨\n\nTomar bhalo thaka-tai amar kache shobcheye boro ❤️🕊️"
  },
  {
    chapter: "Chapter 8 • Fresh Start",
    emoji: "🌅",
    title: "Abar Shuru Howar Asha 🌅✨",
    body: "Ami asha kori ekdin abar tomar ekta hashi-te shob thik hoye jabe 🌸😊\n\nTomake miss korchi khub Nas 🥺🤍"
  },
  {
    chapter: "Chapter 8 • Patience",
    emoji: "🕯️",
    title: "Shanto Mon Niye Opekkhay Achi 🕯️🤍",
    body: "Ami ekhanei achi—kono jor na kore, kono rag na rekhe, shudhu tomake bhalobeshe tomar ferar opekkhay 🥺✨"
  },
  {
    chapter: "Chapter 8 • Quiet Reply",
    emoji: "📲",
    title: "Jodi Boro Kichu Likhte Na Chaw... 📲🤍",
    body: "Tomar rag jodi ektu-o komer dike jay ar tumi ekta chotto signal dite chaw, tahole niche-r jekono ekta tap korte paro 👇✨:",
    type: "reply"
  },
  {
    chapter: "Big Sorry • 1 of 2",
    emoji: "🥺",
    title: "Mon Theke Bolchi... 💔🤍",
    body: "Amar bhul-er jonno joto-ta bola jay, tar cheyeo beshi bhetor theke bolchi 🥺🙏\n\nAmi miss korchi khub, ar sotti-i khub lojjito 💔✨",
    type: "bigSorry1"
  },
  // Page 40: Last Page with sorry-sign.jpg
  {
    chapter: "Big Sorry • 2 of 2",
    emoji: "🤍",
    title: "Fire Esho Please, Nas 🥺❤️",
    body: "Rag-ta komiye ager moto amar kache fire esho please 🥺❤️\n\n— Jia 🤍",
    type: "bigSorry2"
  }
];

// === STATE ===
let currentPage = 0;
let currentTrack = 0;
let isDucked = false;

// === DOM ELEMENTS ===
const passScreen = document.getElementById("password-screen");
const lockBox = document.getElementById("lock-box");
const mainApp = document.getElementById("main-app");
const passInput = document.getElementById("pass-input");
const unlockBtn = document.getElementById("unlock-btn");
const errorMsg = document.getElementById("error-msg");
const mediaStatusEl = document.getElementById("media-status");

const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const trackLabel = document.getElementById("track-label");
const liveTimerEl = document.getElementById("live-timer");

// === PASSWORD UNLOCK WITH SHAKE FEEDBACK ===
function triggerShake() {
  lockBox.classList.remove("shake");
  void lockBox.offsetWidth;
  lockBox.classList.add("shake");
}

function tryUnlock() {
  if (passInput.value.trim() === CORRECT_PASS) {
    passScreen.classList.add("hidden");
    mainApp.classList.remove("hidden");
    startPlaylist(0);
    renderPage(0);
    startFloatingEmojis();
  } else {
    errorMsg.textContent = "Not quite—try your birth date & month (DDMM) 🥺";
    passInput.value = "";
    triggerShake();
  }
}

unlockBtn.addEventListener("click", tryUnlock);
passInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") tryUnlock();
});

// === DUAL-SONG AUTO-NEXT PLAYLIST + SOFT VOLUME DUCKING ===
function startPlaylist(index) {
  currentTrack = index;
  bgMusic.src = PLAYLIST[currentTrack].src;
  trackLabel.textContent = PLAYLIST[currentTrack].title;
  bgMusic.volume = isDucked ? DUCKED_VOLUME : NORMAL_VOLUME;
  bgMusic.play().then(() => {
    musicToggle.textContent = "🎵 Pause";
  }).catch(() => {
    musicToggle.textContent = "▶️ Play";
  });
}

bgMusic.addEventListener("ended", () => {
  const nextTrack = (currentTrack + 1) % PLAYLIST.length;
  startPlaylist(nextTrack);
});

musicToggle.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.volume = isDucked ? DUCKED_VOLUME : NORMAL_VOLUME;
    bgMusic.play();
    musicToggle.textContent = "🎵 Pause";
  } else {
    bgMusic.pause();
    musicToggle.textContent = "▶️ Play";
  }
});

function duckMusic(enableDuck) {
  isDucked = enableDuck;
  if (!bgMusic.paused) {
    bgMusic.volume = enableDuck ? DUCKED_VOLUME : NORMAL_VOLUME;
  }
}

// === CONTINUOUS AUTO-RUNNING LIVE TIMER (SINCE 8TH DEC, 8:57 AM) ===
function formatDuration(ms) {
  if (ms < 0) ms = 0;
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(days)}d : ${pad(hours)}h : ${pad(minutes)}m : ${pad(seconds)}s`;
}

function updateLiveTimer() {
  liveTimerEl.textContent = formatDuration(Date.now() - START_TIME);
}

updateLiveTimer();
setInterval(updateLiveTimer, 1000);

// === PAGE RENDERER ===
function renderPage(index) {
  currentPage = index;
  const data = PAGES[index];

  document.getElementById("chapter-tag").textContent = data.chapter;
  document.getElementById("page-counter").textContent = `Page ${index + 1} of ${PAGES.length}`;
  document.getElementById("page-emoji").textContent = data.emoji;
  document.getElementById("page-title").textContent = data.title;
  document.getElementById("page-body").textContent = data.body;
  mediaStatusEl.textContent = "";

  const pct = ((index + 1) / PAGES.length) * 100;
  document.getElementById("progress-bar").style.width = `${pct}%`;

  const slot = document.getElementById("interactive-slot");
  slot.innerHTML = "";

  if (data.type === "audio") {
    slot.innerHTML = `<audio id="voice-player" controls src="voice.mp3"></audio>`;
    const vp = document.getElementById("voice-player");
    vp.addEventListener("play", () => duckMusic(true));
    vp.addEventListener("pause", () => duckMusic(false));
    vp.addEventListener("ended", () => duckMusic(false));
    vp.addEventListener("error", () => {
      mediaStatusEl.textContent = "Voice note file (voice.mp3) is loading or unavailable 🤍";
    });
  } else if (data.type === "video") {
    slot.innerHTML = `<video id="video-player" controls playsinline src="video.mp4"></video>`;
    const vid = document.getElementById("video-player");
    vid.addEventListener("play", () => duckMusic(true));
    vid.addEventListener("pause", () => duckMusic(false));
    vid.addEventListener("ended", () => duckMusic(false));
    vid.addEventListener("error", () => {
      mediaStatusEl.textContent = "Video file (video.mp4) is loading or unavailable 🤍";
    });
  } else if (data.type === "melt") {
    slot.innerHTML = `
      <div class="melt-box">
        <p id="melt-status">Hold the button for 2 seconds... 🥺❄️🔥</p>
        <button id="melt-btn" class="melt-btn">🤍 Hold to Melt</button>
        <div id="warm-msg" class="hidden-warm-msg hidden">
          "Abhiman-er borof gole geleo amar moner bhetore shudhu tomar jonnoi bhalobasha ar warmth roye geche, Nas 🥺❤️✨"
        </div>
      </div>
    `;
    let holdTimer;
    const meltBtn = document.getElementById("melt-btn");
    const startHold = () => {
      document.getElementById("melt-status").textContent = "Melting the silence... 🔥🤍";
      holdTimer = setTimeout(() => {
        document.getElementById("melt-status").textContent = "Melted 🤍✨";
        document.getElementById("warm-msg").classList.remove("hidden");
      }, 1800);
    };
    const cancelHold = () => clearTimeout(holdTimer);
    meltBtn.addEventListener("mousedown", startHold);
    meltBtn.addEventListener("touchstart", startHold);
    meltBtn.addEventListener("mouseup", cancelHold);
    meltBtn.addEventListener("touchend", cancelHold);
  } else if (data.type === "envelope") {
    slot.innerHTML = `
      <button id="env-btn" class="envelope-btn">💌 Tap to Open Envelope ✨</button>
      <div id="env-msg" class="hidden-warm-msg hidden">${data.secret}</div>
    `;
    document.getElementById("env-btn").addEventListener("click", () => {
      document.getElementById("env-msg").classList.remove("hidden");
    });
  } else if (data.type === "reply") {
    const replies = [
      "Ami shob porlam 🤍✨",
      "Amar rag-ta ektu komlo 🥺🤍",
      "Cholo kotha boli 😊❤️"
    ];
    const wrap = document.createElement("div");
    wrap.className = "reply-options";
    replies.forEach((text) => {
      const btn = document.createElement("button");
      btn.className = "reply-chip";
      btn.textContent = `💬 Send: "${text}"`;
      btn.addEventListener("click", () => {
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank");
      });
      wrap.appendChild(btn);
    });
    slot.appendChild(wrap);
  } else if (data.type === "bigSorry1") {
    slot.innerHTML = `
      <div class="big-sorry-box">
        <div class="giant-sorry-word">SORRY</div>
        <div class="sorry-grid-text">
          SORRY • SORRY • SORRY 🥺<br/>
          SORRY • SORRY • SORRY 🤍
        </div>
      </div>
    `;
  } else if (data.type === "bigSorry2") {
    slot.innerHTML = `
      <div class="big-sorry-box">
        <img id="sorry-img" src="sorry-sign.jpg" alt="Sorry" class="sorry-character-img" />
        <div class="giant-sorry-word">SO SORRY</div>
        <div class="sorry-grid-text">
          SO SORRY • SO SORRY ❤️<br/>
          SO SORRY • SO SORRY 🥺
        </div>
      </div>
    `;
    const sorryImg = document.getElementById("sorry-img");
    sorryImg.addEventListener("error", () => {
      sorryImg.style.display = "none";
      mediaStatusEl.textContent = "Check that sorry-sign.jpg is inside For_Nas folder 🤍";
    });
  }

  document.getElementById("prev-btn").disabled = index === 0;
  const nextBtn = document.getElementById("next-btn");
  nextBtn.textContent = index === PAGES.length - 1 ? "Read Again ↺" : "Next →";

  const card = document.getElementById("story-card");
  card.style.animation = "none";
  card.offsetHeight;
  card.style.animation = null;
}

document.getElementById("prev-btn").addEventListener("click", () => {
  if (currentPage > 0) renderPage(currentPage - 1);
});

document.getElementById("next-btn").addEventListener("click", () => {
  if (currentPage < PAGES.length - 1) {
    renderPage(currentPage + 1);
  } else {
    renderPage(0);
  }
});

// Keyboard Left/Right Arrow Navigation inside Main App
document.addEventListener("keydown", (e) => {
  if (mainApp.classList.contains("hidden")) return;
  if (e.key === "ArrowRight") {
    if (currentPage < PAGES.length - 1) renderPage(currentPage + 1);
  } else if (e.key === "ArrowLeft") {
    if (currentPage > 0) renderPage(currentPage - 1);
  }
});

// === SUBTLE FLOATING EMOJIS ===
function startFloatingEmojis() {
  const container = document.getElementById("floating-emojis");
  const icons = ["🤍", "✨", "🌙", "🕊️", "🥺", "❤️"];
  setInterval(() => {
    const el = document.createElement("span");
    el.className = "float-item";
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = (8 + Math.random() * 6) + "s";
    container.appendChild(el);
    setTimeout(() => el.remove(), 14000);
  }, 1800);
}