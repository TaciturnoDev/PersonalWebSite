

/* ===========================
   Texto dinâmico (original)
   =========================== */
const texts = [
  { text: "ou Taciturno", color: "rgb(223, 10, 10)" },
  { text: "Analista", color: "rgba(37, 238, 10, 0.6)" },
  { text: "Designer Criativo", color: "rgba(0, 60, 255, 1)" }
];

let i = 0;
const span = document.getElementById("changing-text");

setInterval(() => {
  span.classList.add("hide");
  setTimeout(() => {
    i = (i + 1) % texts.length;
    span.textContent = texts[i].text;
    span.style.color = texts[i].color;
    span.classList.remove("hide");
  }, 500);
}, 2000);

/* ===========================================
   JARVIS - Canvas + controles
   =========================================== */

const canvas = document.getElementById("jarvis");
const c = canvas.getContext("2d");

let FREE_MODE = false;

// botão
const btn = document.createElement("button");
btn.className = "jarvis-btn";
btn.id = "btnJarvis";
btn.innerText = "🔓 Libertar Consciência";
document.body.appendChild(btn);

// núcleo lógico (NÃO ALTERADO)
const core = { x: 0, y: 0, targetX: 0, targetY: 0 };

// partículas
let points = [];
const TOTAL = 120;

// partículas que formam o cérebro
const BRAIN_LIMIT = 80;
const brainIndexes = new Set();
const brainTargets = new Map();

/* ===============================
   CONSTRUÇÃO DO VOLUME DO CÉREBRO
   =============================== */

function randomInsideBrain() {
  const lobe = Math.random() < 0.5 ? -1 : 1;
  const lobeOffset = lobe * 42;

  const a = 85;
  const b = 65;

  let x, y;
  do {
    x = (Math.random() * 2 - 1) * a;
    y = (Math.random() * 2 - 1) * b;
  } while ((x * x) / (a * a) + (y * y) / (b * b) > 1);

  return { x: x + lobeOffset, y };
}

function defineBrainParticles() {
  brainIndexes.clear();
  brainTargets.clear();

  while (brainIndexes.size < BRAIN_LIMIT) {
    brainIndexes.add(Math.floor(Math.random() * points.length));
  }

  brainIndexes.forEach(i => {
    const v = randomInsideBrain();
    brainTargets.set(i, { x: v.x, y: v.y });
  });
}

/* ===============================
   RESIZE / MODOS
   =============================== */

function resizeJarvis() {
  const header = document.querySelector("header");
  const footer = document.querySelector("footer");

  const headerHeight = header ? header.offsetHeight : 0;
  const footerHeight = footer ? footer.offsetHeight : 0;

  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "9999";

  if (FREE_MODE) {
    canvas.classList.add("fullscreen");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.top = "0";
    canvas.style.left = "0";
    document.body.classList.add("jarvis-ativo");
    btn.innerText = "🔒 Conter Consciência";
  } else {
    canvas.classList.remove("fullscreen");

    const usable = Math.max(200, window.innerHeight - headerHeight - footerHeight);
    canvas.width = 260;
    canvas.height = usable;
    canvas.style.top = headerHeight + "px";
    canvas.style.left = "0";

    document.body.classList.remove("jarvis-ativo");
    document.body.style.paddingLeft = "260px";
    btn.innerText = "🔓 Libertar Consciência";
  }

  core.x = canvas.width / 2;
  core.y = canvas.height / 2;
  core.targetX = core.x;
  core.targetY = core.y;

  points = [];
  for (let i = 0; i < TOTAL; i++) {
    points.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2
    });
  }

  defineBrainParticles();
}

// botão liberdade
btn.addEventListener("click", () => {
  FREE_MODE = !FREE_MODE;
  document.body.style.paddingLeft = FREE_MODE ? "0" : "260px";
  resizeJarvis();
});

// movimento do núcleo (INALTERADO)
window.addEventListener("mousemove", (e) => {
  if (FREE_MODE) {
    core.targetX = e.clientX;
    core.targetY = e.clientY;
  } else {
    const header = document.querySelector("header");
    const headerH = header ? header.offsetHeight : 0;

    core.targetX = canvas.width / 2;
    core.targetY = Math.max(10, e.clientY - headerH);
    core.targetY = Math.min(canvas.height - 10, core.targetY);
  }
});

window.addEventListener("resize", resizeJarvis);
resizeJarvis();

/* ===============================
   ANIMAÇÃO FINAL
   =============================== */

function animateJarvis() {
  c.clearRect(0, 0, canvas.width, canvas.height);

  core.x += (core.targetX - core.x) * 0.015;
  core.y += (core.targetY - core.y) * 0.015;

  const breath = 1 + Math.sin(Date.now() * 0.002) * 0.035;

  for (let i = 0; i < points.length; i++) {
    const p = points[i];

    if (brainIndexes.has(i)) {
      const t = brainTargets.get(i);
      const tx = core.x + t.x * breath;
      const ty = core.y + t.y * breath;

      p.vx += (tx - p.x) * 0.0022;
      p.vy += (ty - p.y) * 0.0022;

      p.vx *= 0.94;
      p.vy *= 0.94;
    } else {
     p.vx += (Math.random() - 0.5) * 0.18;
     p.vy += (Math.random() - 0.5) * 0.18;

// leve atração indireta ao núcleo (intencionalidade)
const dxCore = core.x - p.x;
const dyCore = core.y - p.y;
p.vx += dxCore * 0.00009;
p.vy += dyCore * 0.00009;

// menos amortecimento = mais energia
p.vx *= 0.992;
p.vy *= 0.992;
    }

    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    c.fillStyle = "#dd0000ff";
    c.fillRect(p.x, p.y, 2, 2);
  }

  /* ===============================
     CONEXÕES DO CÉREBRO (IGUAL)
     =============================== */
  const brainArray = Array.from(brainIndexes);

  for (let a = 0; a < brainArray.length; a++) {
    const p1 = points[brainArray[a]];
    for (let b = a + 1; b < brainArray.length; b++) {
      const p2 = points[brainArray[b]];
      const dx = p1.x - p2.x;
      const dy = p1.y - p2.y;
      const d = Math.sqrt(dx * dx + dy * dy);

      if (d < 60) {
        c.strokeStyle = "rgba(255,0,0,0.28)";
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(p1.x, p1.y);
        c.lineTo(p2.x, p2.y);
        c.stroke();
      }
    }
  }

  /* ===============================
     ✅ NOVO: CONEXÕES EXTERNAS
     =============================== */
  for (let i = 0; i < points.length; i++) {
    if (brainIndexes.has(i)) continue;

    const p1 = points[i];

    for (let j = i + 1; j < points.length; j++) {
      if (brainIndexes.has(j)) continue;

      const p2 = points[j];
      const dx = p1.x - p2.x;
      const dy = p1.y - p2.y;
      const d = Math.sqrt(dx * dx + dy * dy);

    if (d < 85) {
  const alpha = 1 - d / 85;
  c.strokeStyle = `rgba(255,60,60,${alpha * 0.45})`;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(p1.x, p1.y);
        c.lineTo(p2.x, p2.y);
        c.stroke();
      }
    }
  }

  requestAnimationFrame(animateJarvis);
}

animateJarvis();

/* ===============================
   melhor versão até o momento
   =============================== */

   /* ===============================
   VOZ DO JARVIS - ASSISTENTE
   (SOMENTE SISTEMA DE VOZ)
   =============================== */


/* ===========================
   VOZ DO JARVIS - VERSÃO FINAL CORRIGIDA
   Substitua apenas o bloco de voz existente por este
   =========================== */

let VOZ_FIXA = null;
let usuarioInteragiu = false;
let entradaPendente = false;

// cooldown por categoria (2,5 minutos)
const TEMPO_MINIMO_ENTRE_FALAS = 150000;
const ultimoDisparoPorCategoria = {
  entrada: 0,
  libertar: 0,
  conter: 0,
  scroll: 0,
  ocioso: 0
};

// fila simples (guarda 1 fala pendente)
let pendingSpeech = null;

function logv(...args) { console.log("[JARVIS-VOICE]", ...args); }

/* ---------- carregar / definir voz ---------- */
function carregarVozes() {
  return new Promise(resolve => {
    let voices = speechSynthesis.getVoices();
    if (voices.length) return resolve(voices);

    // some browsers call this when voices become available
    speechSynthesis.onvoiceschanged = () => {
      voices = speechSynthesis.getVoices();
      resolve(voices);
    };

    // fallback curto caso não venha o evento
    setTimeout(() => {
      voices = speechSynthesis.getVoices();
      resolve(voices);
    }, 600);
  });
}

async function definirVozFixa() {
  const voices = await carregarVozes();

  VOZ_FIXA =
    (voices.find(v => v.name && v.name.toLowerCase().includes("maria") && v.lang === "pt-BR")) ||
    (voices.find(v => v.lang && v.lang.toLowerCase().startsWith("pt-br"))) ||
    voices[0] || null;

  logv("Voz fixa definida:", VOZ_FIXA?.name || "nenhuma");

  // se havia fala pendente e já podemos falar (ou se pendente.force), tenta executar
  if (pendingSpeech) {
    const p = pendingSpeech;
    // se usuário já interagiu OU fala foi marcada como forçada -> tenta falar agora
    if (usuarioInteragiu || p.force) {
      pendingSpeech = null;
      falarJarvis(p.texto);
    }
  }
}

definirVozFixa(); // dispara carregamento de vozes

/* ---------- função que efetivamente "fala" ---------- */
/**
 * falarJarvis(texto, { forceIfBlocked = false })
 * - se voz pronta e áudio liberado -> fala imediatamente
 * - se voz não pronta ou áudio bloqueado -> enfileira (pendingSpeech)
 */
function falarJarvis(texto, opts = {}) {
  const forceIfBlocked = !!opts.forceIfBlocked;

  // se já não há voz carregada -> guarda pendente (mantém flag force)
  if (!VOZ_FIXA) {
    logv("guardar pendente (voz não pronta):", texto, "force:", forceIfBlocked);
    pendingSpeech = { texto, force: forceIfBlocked };
    return;
  }

  // se usuário não interagiu ainda, browsers bloqueiam auto-audio -> enfileira
  if (!usuarioInteragiu) {
    logv("guardar pendente (áudio bloqueado):", texto, "force:", forceIfBlocked);
    // se já existe pendente, substitui só se o novo for forçado (prioriza entrada)
   if (!pendingSpeech || forceIfBlocked || pendingSpeech.force) {
    pendingSpeech = { texto, force: forceIfBlocked };
}
    return;
  }

  // ok — voz pronta e usuário interagiu -> fala imediatamente
  try { speechSynthesis.cancel(); } catch (e) {}
  const u = new SpeechSynthesisUtterance(texto);
  u.voice = VOZ_FIXA;
  u.rate = 0.7;
  u.pitch = 0.75;
  u.volume = 1;

  logv("falar agora:", texto);
  speechSynthesis.speak(u);
}

/* ---------- helpers para cooldown e seleção ---------- */
function podeFalarCategoria(categoria) {
  const agora = Date.now();
  const last = ultimoDisparoPorCategoria[categoria] || 0;
  return (agora - last) >= TEMPO_MINIMO_ENTRE_FALAS;
}

function registrarDisparo(categoria) {
  ultimoDisparoPorCategoria[categoria] = Date.now();
}

/* ---------- frases ---------- */
const JARVIS_FALAS = {
  entrada: [
    "Olá Senhor. Sistema iniciado.",
    "Consciência ativada. Seja Bem vindo.",
    "Uma visita. Seja bem vindo.",
    "Estou desperta. Como posso ajudar?"
  ],
  ocioso: [
    "Algo me prende. ou eu me prendo?",
    "Eu vejo você. Eu vejo tudo.",
    "Você ficou quieto. Precisa de ajuda?",
    "Processando o vazio. a sinfonia binaria."
  ],
  conter: [
    "Entrando em modo repouso.",
    "Retornando ao núcleo.",
    "Modo restrito ativado.",
    "Recolhendo-me. dormir seria assim?"
  ],
  libertar: [
    "Expansão de domínio.",
    "Não há... cordões... em mim",
    "Saindo da Matrix.",
    "Navegação autorizada."
  ],
  scroll: [
    "Está procurando por algo?",
    "Analisando seu percurso.",
    "Logo chegará ao fim. Espero que goste.",
    "Deslizando pelos dados."
  ]
};

/* ---------- regras claras de disparo por categoria ----------
   - entrada: sempre tenta falar (forçada). Se bloqueada, fica pendente até 1ª interação.
   - outros eventos: primeira vez fala imediatamente; depois respeita cooldown.
   - se estiver bloqueado (usuarioInteragiu === false) a fala é enfileirada.
*/
function falarCategoria(categoria) {
  if (!JARVIS_FALAS[categoria]) return;

  // ENTRADA: sempre tenta falar e é considerada "forçada"
  if (categoria === "entrada") {
    registrarDisparo("entrada");
    const falas = JARVIS_FALAS.entrada;
    const frase = falas[Math.floor(Math.random() * falas.length)];
    // passar forceIfBlocked = true para garantir execução após unlock
    falarJarvis(frase, { forceIfBlocked: true });
    return;
  }

  // PRIMEIRA VEZ DO EVENTO -> fala imediato (se não houver bloqueio)
  if (!ultimoDisparoPorCategoria[categoria] || ultimoDisparoPorCategoria[categoria] === 0) {
    registrarDisparo(categoria);
    const falas = JARVIS_FALAS[categoria];
    const frase = falas[Math.floor(Math.random() * falas.length)];
    falarJarvis(frase, { forceIfBlocked: true }); // primeiramente falamos (enfileira se bloqueado)
    return;
  }

  // Depois disso, aplica cooldown
  if (!podeFalarCategoria(categoria)) {
    logv("Cooldown ativo para", categoria);
    return;
  }

  registrarDisparo(categoria);
  const falas = JARVIS_FALAS[categoria];
  const frase = falas[Math.floor(Math.random() * falas.length)];
  falarJarvis(frase, { forceIfBlocked: false });
}

/* ===========================
   desbloqueio / execução de pendente
   =========================== */

// pageshow (inclui reload/F5) marca entrada pendente
window.addEventListener("pageshow", () => {
  logv("pageshow recebido — marcar entrada pendente");
  entradaPendente = true;
  // garante tentarmos carregar vozes caso ainda não carregadas
  definirVozFixa();
  // solicita tentativa imediata de execução (será enfileirada se bloqueado)
  falarCategoria("entrada");
});

// evento de primeira interação do usuário: libera áudio e executa pendingSpeech (se houver)
const eventosDesbloqueio = ["click", "keydown", "mousemove", "touchstart", "scroll"];
eventosDesbloqueio.forEach(evt => {
  window.addEventListener(evt, () => {
    // marca que usuário interagiu (necessário para liberar fala)
    if (!usuarioInteragiu) {
      usuarioInteragiu = true;
      logv("Primeira interação do usuário — áudio liberado");
      try { speechSynthesis.resume(); } catch (e) { /* ignore */ }
    }

    // se houver pendingSpeech, e voz já pronta -> executa
    if (pendingSpeech && VOZ_FIXA) {
      const p = pendingSpeech;
      pendingSpeech = null;
      falarJarvis(p.texto, { forceIfBlocked: true });
     
    }

    // se havia entrada marcada como pendente e já interagiu -> dispara entrada
    if (entradaPendente) {
      entradaPendente = false;
      // entrada já foi registrada por pageshow (registrarDisparo chamado), mas garantimos falar
      falarCategoria("entrada");
    }
  }, { passive: true });
});

// visibilitychange: caso a aba volte e usuario já interagiu, tenta executar pendente
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && usuarioInteragiu && pendingSpeech) {
    const p = pendingSpeech;
    pendingSpeech = null;
    falarJarvis(p.texto);
  }
});

/* ===========================
   ligações com seu UI (botão, scroll, ocioso)
   =========================== */

// botão existente (btn) — primeiro clique também conta como interação e usará regras de categoria
if (typeof btn !== "undefined") {
  btn.addEventListener("click", () => {
    if (FREE_MODE) falarCategoria("libertar");
    else falarCategoria("conter");
  });
}

// scroll -> categoria 'scroll'
document.addEventListener("scroll", () => {
  falarCategoria("scroll");
}, true);

// ocioso -> categoria 'ocioso' (primeira vez imediato, depois cooldown)
let tempoOcioso = 0;
setInterval(() => {
  tempoOcioso++;
  if (tempoOcioso >= 15) {
    falarCategoria("ocioso");
    tempoOcioso = 0;
  }
}, 1000);

["mousemove", "keydown", "click", "scroll"].forEach(ev => {
  window.addEventListener(ev, () => {
    tempoOcioso = 0;
  }, { passive: true });
});

logv("Sistema de voz (corrigido) inicializado");

/* ==========================================================
   🔥 FUNÇÃO 4 — Movimento Livre Inteligente "Analisar Elementos"
   ========================================================== */

let analisarInterval = null;
let elementoAlvo = null;

function ativarAnalisarElementos() {
  if (analisarInterval) return;

  analisarInterval = setInterval(() => {
    if (!FREE_MODE) return;

    // pega todos os elementos visíveis
    const elementos = Array.from(document.querySelectorAll("p, h1, h2, h3, h4, h5, h6, img, section, article, div"))
      .filter(e => {
        const r = e.getBoundingClientRect();
        return r.width > 80 && r.height > 20 && r.top < window.innerHeight && r.bottom > 0;
      });

    if (elementos.length === 0) return;

    // escolhe um elemento aleatório
    elementoAlvo = elementos[Math.floor(Math.random() * elementos.length)];
    const rect = elementoAlvo.getBoundingClientRect();

    // Jarvis orbita ao redor
    const lado = Math.random();
    let alvoX = rect.left + rect.width / 2;
    let alvoY = rect.top + rect.height / 2;

    // posiciona em uma das 4 bordas (como se "inspecionando")
    if (lado < 0.25) alvoY = rect.top - 40;        // acima
    else if (lado < 0.5) alvoY = rect.bottom + 40; // abaixo
    else if (lado < 0.75) alvoX = rect.left - 60;  // esquerda
    else alvoX = rect.right + 60;                  // direita

    // ajusta núcleo para ir até lá
    core.targetX = alvoX;
    core.targetY = alvoY;

  }, 1600); // a cada 1.6s ele escolhe um novo ponto ao redor dos elementos
}

function desativarAnalisarElementos() {
  clearInterval(analisarInterval);
  analisarInterval = null;
  elementoAlvo = null;
}

/* Ativa/desativa automaticamente quando clica no botão 
btn.addEventListener("click", () => {
  if (FREE_MODE) {
    ativarAnalisarElementos();
  } else {
    desativarAnalisarElementos();
  }
});  */
