const carousel = document.getElementById("carousel3d");
const items = document.querySelectorAll(".carousel-3d .item");

let curr = 0;
const total = items.length;

/* =============================
   RENDERIZAÇÃO 3D
============================= */
function renderCarousel() {
  const angle = 360 / total;

  items.forEach((item, i) => {
    const rotation = angle * (i - curr);

    item.classList.remove("center");

    item.style.transform =
      `rotateY(${rotation}deg) translateZ(380px)`;

    if (i === curr) {
      item.classList.add("center");
    }
  });
}

/* Inicialização */
renderCarousel();

/* =============================
   NAVEGAÇÃO DO CARROSSEL
============================= */
document.getElementById("btn-next").addEventListener("click", () => {
  curr = (curr + 1) % total;
  renderCarousel();
});

document.getElementById("btn-prev").addEventListener("click", () => {
  curr = (curr - 1 + total) % total;
  renderCarousel();
});

/* =============================
   OVERLAY / EXPANSÃO
============================= */
const overlay = document.querySelector(".image-overlay");
const overlayImg = document.getElementById("overlayImg");
const closeBtn = overlay.querySelector(".close-btn");
const overlayNext = overlay.querySelector(".overlay-next");
const overlayPrev = overlay.querySelector(".overlay-prev");

/* Abrir overlay SOMENTE no item central */
items.forEach((item, index) => {
  item.addEventListener("click", () => {
    if (!item.classList.contains("center")) return;

    curr = index;
    openOverlay(item);
  });
});

/* Função central */
function openOverlay(item) {
  const bg = item.style.backgroundImage;
  if (!bg) return;

  overlayImg.src = bg.slice(5, -2);

  document.body.classList.add("carousel-open");
  overlay.classList.add("active");
}

/* =============================
   NAVEGAÇÃO DENTRO DO OVERLAY
============================= */
overlayNext.addEventListener("click", e => {
  e.stopPropagation();
  curr = (curr + 1) % total;
  renderCarousel();
  openOverlay(items[curr]);
});

overlayPrev.addEventListener("click", e => {
  e.stopPropagation();
  curr = (curr - 1 + total) % total;
  renderCarousel();
  openOverlay(items[curr]);
});

/* =============================
   FECHAMENTO DO OVERLAY
============================= */
function closeOverlay() {
  overlay.classList.remove("active");
  document.body.classList.remove("carousel-open");
}

closeBtn.addEventListener("click", closeOverlay);

overlay.addEventListener("click", e => {
  if (e.target === overlay) closeOverlay();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && overlay.classList.contains("active")) {
    closeOverlay();
  }
});
