/* Escaparate interactivo del Hero, galería de capturas por entorno y Lightbox */
import { HERO_SCREENS, SCREENSHOTS } from './data.js';
import { iconSvg } from './icons.js';

export function mountHeroShowcase(containerId) {
  const root = document.getElementById(containerId);
  if (!root) return;

  let activeId = HERO_SCREENS[0].id;

  const render = () => {
    const item = HERO_SCREENS.find((s) => s.id === activeId) || HERO_SCREENS[0];
    root.innerHTML = `
      <div class="showcase-tabs" role="tablist" aria-label="Vistas de LexWave">
        ${HERO_SCREENS.map((s) => `
          <button type="button" role="tab" aria-selected="${s.id === activeId}" class="showcase-tab ${s.id === activeId ? 'on' : ''}" data-screen="${s.id}">
            ${s.label}
          </button>
        `).join('')}
      </div>

      <div class="app-window">
        <div class="app-winbar">
          <span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="win-title">${item.windowTitle}</span>
          <button type="button" class="win-zoom" data-zoom-src="${item.file}" data-zoom-alt="${item.alt}">Ampliar</button>
        </div>
        <img src="${item.file}" alt="${item.alt}" data-zoom-src="${item.file}" data-zoom-alt="${item.alt}">
        <div class="showcase-foot">
          <span>${item.caption}</span>
          <div class="chips">
            ${item.specs.map((sp) => `<span class="chip">${sp}</span>`).join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-screen]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.screen;
        render();
      });
    });
  };

  render();
}

export function renderScreenshotGallery(container, envKey) {
  if (!container) return;
  const items = SCREENSHOTS[envKey] || [];
  const isAndroid = envKey === 'android';

  container.classList.toggle('mobile-grid', isAndroid);
  container.innerHTML = items.map((item) => `
    <article class="cap-card rv">
      <div class="cap-frame ${isAndroid ? 'android' : 'desktop'}">
        ${isAndroid ? '' : `
          <div class="cap-winbar">
            <span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>${item.windowTitle}</span>
          </div>
        `}
        <img class="cap-img" src="${item.file}" alt="${item.title}" loading="lazy" data-zoom-src="${item.file}" data-zoom-alt="${item.title} — ${item.desc}">
        <div class="cap-placeholder" hidden>
          <span class="ico">${iconSvg('image')}</span>
          <strong style="font-size:.88rem">Captura pendiente</strong>
          <code>${item.file}</code>
        </div>
      </div>
      <div class="cap-meta">
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>
    </article>
  `).join('');

  container.querySelectorAll('.cap-img').forEach((img) => {
    img.addEventListener('error', () => {
      img.hidden = true;
      const ph = img.parentElement.querySelector('.cap-placeholder');
      if (ph) ph.hidden = false;
    });
  });
}

export function setupGlobalLightbox() {
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-zoom-src]');
    if (!trigger) return;
    openLightbox(trigger.dataset.zoomSrc, trigger.dataset.zoomAlt || '');
  });
}

export function openLightbox(src, alt) {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Vista ampliada de captura');
  lb.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Cerrar vista ampliada">${iconSvg('x')}</button>
    <div class="lightbox-inner">
      <img src="${src}" alt="${alt}">
      ${alt ? `<span class="lightbox-cap">${alt}</span>` : ''}
    </div>
  `;
  const close = () => {
    lb.remove();
    document.documentElement.style.overflow = '';
  };
  const onKey = (e) => {
    if (e.key === 'Escape') {
      document.removeEventListener('keydown', onKey);
      close();
    }
  };
  lb.querySelector('.lightbox-close').addEventListener('click', () => {
    document.removeEventListener('keydown', onKey);
    close();
  });
  lb.addEventListener('click', (e) => {
    if (e.target === lb) {
      document.removeEventListener('keydown', onKey);
      close();
    }
  });
  document.addEventListener('keydown', onKey);
  document.documentElement.style.overflow = 'hidden';
  document.body.appendChild(lb);
}

export function observeReveals(scope = document) {
  const els = scope.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach((el) => io.observe(el));
}
