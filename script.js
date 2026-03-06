/* ═══════════════════════════════════════════
   FULL METAL ALCHEMIST — script.js
   Animations légères au scroll + galerie
   ═══════════════════════════════════════════ */

/* ── Fade-in au scroll (Intersection Observer) ── */
const revealTargets = document.querySelectorAll(
  '.card, .lore-card, .gallery-item, .intro__text, .intro__img-wrap, .video-wrap, .section-tag, h2'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealTargets.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.04}s, transform 0.6s ease ${i * 0.04}s`;
  revealObserver.observe(el);
});

/* Classe .visible déclenche l'animation */
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);
});

/* ── Lightbox simple pour la galerie ── */
const galleryItems = document.querySelectorAll('.gallery-item img');

if (galleryItems.length) {
  // Créer l'overlay
  const overlay = document.createElement('div');
  overlay.id = 'lightbox';
  overlay.innerHTML = `
    <div class="lb-backdrop"></div>
    <button class="lb-close" aria-label="Fermer">✕</button>
    <img class="lb-img" src="" alt="" />
  `;
  document.body.appendChild(overlay);

  const lbImg      = overlay.querySelector('.lb-img');
  const lbClose    = overlay.querySelector('.lb-close');
  const lbBackdrop = overlay.querySelector('.lb-backdrop');

  const openLightbox = (src, alt) => {
    lbImg.src = src;
    lbImg.alt = alt;
    overlay.classList.add('lb-open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    overlay.classList.remove('lb-open');
    document.body.style.overflow = '';
  };

  galleryItems.forEach((img) => {
    img.addEventListener('click', () => {
      if (!img.classList.contains('img-placeholder')) {
        openLightbox(img.src, img.alt);
      }
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lbBackdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Styles de la lightbox injectés en JS
  const lbStyle = document.createElement('style');
  lbStyle.textContent = `
    #lightbox {
      position: fixed; inset: 0; z-index: 9999;
      display: flex; align-items: center; justify-content: center;
      opacity: 0; pointer-events: none;
      transition: opacity .3s ease;
    }
    #lightbox.lb-open { opacity: 1; pointer-events: all; }
    .lb-backdrop {
      position: absolute; inset: 0;
      background: rgba(0,0,0,.92);
    }
    .lb-img {
      position: relative; z-index: 1;
      max-width: 90vw; max-height: 90vh;
      object-fit: contain;
      border: 1px solid rgba(212,160,23,.3);
      border-radius: 4px;
      box-shadow: 0 0 60px rgba(0,0,0,.9);
      transition: transform .3s ease;
    }
    #lightbox.lb-open .lb-img { transform: scale(1); }
    .lb-close {
      position: absolute; top: 1.2rem; right: 1.5rem; z-index: 2;
      background: transparent; border: 1px solid rgba(212,160,23,.4);
      color: #d4a017; font-size: 1.2rem; cursor: pointer;
      width: 2.4rem; height: 2.4rem; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      transition: background .2s, color .2s;
    }
    .lb-close:hover { background: #d4a017; color: #0a0a0b; }
  `;
  document.head.appendChild(lbStyle);
}

/* ── Parallaxe légère sur le hero ── */
const heroCircle = document.querySelector('.hero__alchemic-circle');
if (heroCircle) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroCircle.style.transform = `translate(-50%, calc(-50% + ${y * 0.15}px))`;
  }, { passive: true });
}
