/* =========================================
   快速設定區（以後改賣場連結只要改這一行，會同步套用全站 5 個按鈕）
   ========================================= */
const MALL_URL =
  "https://famistore.famiport.com.tw/famistore/users/6380123/malls/6b2cb35e212990b28d4dd1b6";

function applyBuyLinks() {
  document.querySelectorAll("[data-buy-link]").forEach((el) => {
    el.href = MALL_URL;
  });
}

function initFaq() {
  const items = document.querySelectorAll(".faq-item");

  items.forEach((item, index) => {
    const btn = item.querySelector(".faq-q");
    const panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;

    const panelId = panel.id || `faq-panel-${index + 1}`;
    panel.id = panelId;
    btn.setAttribute("aria-controls", panelId);
    panel.setAttribute("aria-hidden", "true");

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      items.forEach((other) => {
        if (!other.classList.contains("open")) return;
        other.classList.remove("open");
        other.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
        other.querySelector(".faq-a")?.setAttribute("aria-hidden", "true");
      });

      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        panel.setAttribute("aria-hidden", "false");
      }
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  if (!lightbox || !lightboxImg || !lightboxClose) return;

  let lastTrigger = null;

  const openLightbox = (img) => {
    lastTrigger = img;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightboxImg.removeAttribute("src");
    lightboxImg.alt = "";
    document.body.style.overflow = "";
    lastTrigger?.focus();
    lastTrigger = null;
  };

  document.querySelectorAll(".zoomable").forEach((img) => {
    img.setAttribute("role", "button");
    img.setAttribute("tabindex", "0");
    img.setAttribute("aria-label", `${img.alt}（點擊放大檢視）`);

    img.addEventListener("click", () => openLightbox(img));
    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(img);
      }
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

applyBuyLinks();
initFaq();
initLightbox();
initScrollReveal();
