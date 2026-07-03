document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- MENU MOBILE ---------- */
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");
navToggle.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});
mobileNav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    mobileNav.classList.remove("open");
  }),
);

/* ---------- REPRODUCTOR ---------- */
const audio = document.getElementById("radioStream");
const heroPlay = document.getElementById("heroPlay");
const heroIcon = document.getElementById("heroIcon");
const miniPlay = document.getElementById("miniPlay");
const miniIcon = document.getElementById("miniIcon");
const eq = document.getElementById("eq");
const status = document.getElementById("playerStatus");
const miniSub = document.getElementById("miniSub");
const miniPlayer = document.getElementById("miniPlayer");

const ICON_PLAY = '<path d="M8 5v14l11-7z"/>';
const ICON_PAUSE = '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>';

let isPlaying = false;

function setPlayingUI(playing) {
  isPlaying = playing;
  heroPlay.classList.toggle("playing", playing);
  miniPlay.classList.toggle("playing", playing);
  eq.classList.toggle("playing", playing);
  heroIcon.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
  miniIcon.innerHTML = (playing ? ICON_PAUSE : ICON_PLAY).replace(
    "/>",
    ' fill="#fff"/>',
  );
  status.textContent = playing
    ? "Sonando en vivo ahora"
    : "Tocá play para escuchar en vivo";
  miniSub.textContent = playing ? "Sonando en vivo" : "En vivo · 24 horas";
}

function toggleAudio() {
  if (isPlaying) {
    audio.pause();
    setPlayingUI(false);
  } else {
    status.textContent = "Conectando…";
    miniSub.textContent = "Conectando…";
    audio
      .play()
      .then(() => setPlayingUI(true))
      .catch(() => {
        status.textContent = "No se pudo conectar. Probá de nuevo.";
        miniSub.textContent = "No se pudo conectar";
      });
  }
}

heroPlay.addEventListener("click", toggleAudio);
miniPlay.addEventListener("click", toggleAudio);

audio.addEventListener("waiting", () => {
  status.textContent = "Conectando…";
});
audio.addEventListener("playing", () => setPlayingUI(true));
audio.addEventListener("error", () => {
  status.textContent = "No se pudo conectar a la señal en vivo.";
  miniSub.textContent = "Sin señal";
  setPlayingUI(false);
});

/* mostrar mini-player al bajar del hero (mobile) */
const hero = document.querySelector(".hero");
const io = new IntersectionObserver(
  ([entry]) => {
    miniPlayer.classList.toggle("visible", !entry.isIntersecting);
  },
  { threshold: 0.15 },
);
io.observe(hero);

/* ---------- TICKER ---------- */
const tickerFrases = [
  "Dios tiene un propósito hermoso para tu vida hoy",
  "No temas, porque yo estoy contigo — Isaías 41:10",
  "Hoy es un buen día para agradecer",
  "La fe mueve montañas",
  "Compartí esta emisora con alguien que necesite ánimo",
  "Escuchanos las 24 horas, todos los días",
];
const track = document.getElementById("tickerTrack");
const items = [...tickerFrases, ...tickerFrases];
track.innerHTML = items
  .map((f) => `<span class="ticker-item">✦ ${f}</span>`)
  .join("");

/* ---------- PALABRA DEL DÍA ---------- */
const versiculos = [
  {
    ref: "Juan 3:16",
    text: "De tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree no se pierda, mas tenga vida eterna.",
  },
  { ref: "Salmos 23:1", text: "Jehová es mi pastor; nada me faltará." },
  { ref: "Filipenses 4:13", text: "Todo lo puedo en Cristo que me fortalece." },
  {
    ref: "Isaías 41:10",
    text: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo.",
  },
  {
    ref: "Proverbios 3:5-6",
    text: "Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia.",
  },
  {
    ref: "Jeremías 29:11",
    text: "Porque yo sé los pensamientos que tengo acerca de vosotros, pensamientos de paz, y no de mal, para daros el fin que esperáis.",
  },
  {
    ref: "Romanos 8:28",
    text: "A los que aman a Dios, todas las cosas les ayudan a bien.",
  },
  {
    ref: "Salmos 46:1",
    text: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.",
  },
  {
    ref: "Mateo 11:28",
    text: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.",
  },
  {
    ref: "Josué 1:9",
    text: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo.",
  },
  {
    ref: "2 Corintios 5:17",
    text: "De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas.",
  },
  {
    ref: "Salmos 34:18",
    text: "Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu.",
  },
];

const frasesAliento = [
  "No estás solo hoy: hay una familia que ora por vos.",
  "Cada amanecer es una nueva oportunidad de la mano de Dios.",
  "Tu oración de hoy puede ser el milagro de mañana.",
  "Respirá hondo: Dios ya conoce tu situación y está obrando.",
  "Sea cual sea tu carga hoy, no la lleves solo.",
  "La adoración cambia la atmósfera. Alabá aunque no tengas ganas.",
  "Un paso de fe vale más que mil pasos de duda.",
  "Hoy es un buen día para perdonar y sentirte libre.",
];

const palabraItems = [];
versiculos.forEach((v) =>
  palabraItems.push({ type: "versiculo", text: v.text, ref: v.ref }),
);
frasesAliento.forEach((f) =>
  palabraItems.push({ type: "frase", text: f, ref: "Palabra de aliento" }),
);
palabraItems.sort(() => Math.random() - 0.5);

const palabraText = document.getElementById("palabraText");
const palabraRef = document.getElementById("palabraRef");
const palabraTag = document.getElementById("palabraTag");
const palabraDots = document.getElementById("palabraDots");
let palabraIndex = 0;
let palabraTimer;

palabraItems.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  palabraDots.appendChild(dot);
});

function renderPalabra(i) {
  const item = palabraItems[i];
  palabraText.style.opacity = 0;
  setTimeout(() => {
    palabraText.textContent = "“" + item.text + "”";
    palabraRef.textContent = item.ref;
    palabraTag.textContent =
      item.type === "versiculo" ? "Versículo" : "Palabra de aliento";
    palabraTag.className = "tag-pill " + item.type;
    [...palabraDots.children].forEach((d, idx) =>
      d.classList.toggle("active", idx === i),
    );
    palabraText.style.opacity = 1;
  }, 200);
}

function nextPalabra() {
  palabraIndex = (palabraIndex + 1) % palabraItems.length;
  renderPalabra(palabraIndex);
}
function prevPalabra() {
  palabraIndex = (palabraIndex - 1 + palabraItems.length) % palabraItems.length;
  renderPalabra(palabraIndex);
}
function resetTimer() {
  clearInterval(palabraTimer);
  palabraTimer = setInterval(nextPalabra, 9000);
}

document.getElementById("palabraNext").addEventListener("click", () => {
  nextPalabra();
  resetTimer();
});
document.getElementById("palabraPrev").addEventListener("click", () => {
  prevPalabra();
  resetTimer();
});

renderPalabra(0);
resetTimer();
