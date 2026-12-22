/* Escaparate interactivo del Hero (Desktop en PC, abanico Android en celular), galería y Lightbox */
import { HERO_SCREENS, MOBILE_HERO_SCREENS, SCREENSHOTS } from './data.js';
import { iconSvg } from './icons.js';

function isMobileShowcase() {
  const ua = (navigator.userAgent || '').toLowerCase();
  const mobileUa = /android|iphone|ipad|ipod|mobile/.test(ua);
  return mobileUa || window.matchMedia('(max-width: 767px)').matches;
}

export function mountHeroShowcase(containerId) {
  const root = document.getElementById(containerId);
  if (!root) return;

  let activeDesktopId = HERO_SCREENS[0].id;
  let activeMobileId = MOBILE_HERO_SCREENS[0].id;
  let lastMode = null;

  const renderDesktop = () => {
    const item = HERO_SCREENS.find((s) => s.id === activeDesktopId) || HERO_SCREENS[0];
    root.innerHTML = `
      <div class="showcase-tabs-wrap">
        <div class="showcase-tabs" role="tablist" aria-label="Vistas de LexWave">
          ${HERO_SCREENS.map((s) => `
            <button type="button" role="tab" aria-selected="${s.id === activeDesktopId}" class="showcase-tab ${s.id === activeDesktopId ? 'on' : ''}" data-screen="${s.id}">
              ${s.label}
            </button>
          `).join('')}
        </div>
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
        activeDesktopId = btn.dataset.screen;
        renderDesktop();
      });
    });
  };

  const renderMobile = () => {
    const item = MOBILE_HERO_SCREENS.find((s) => s.id === activeMobileId) || MOBILE_HERO_SCREENS[0];
    root.innerHTML = `
      <div class="showcase-tabs-wrap">
        <div class="showcase-tabs" role="tablist" aria-label="Vistas de LexWave en Android">
          ${MOBILE_HERO_SCREENS.map((s) => `
            <button type="button" role="tab" aria-selected="${s.id === activeMobileId}" class="showcase-tab ${s.id === activeMobileId ? 'on' : ''}" data-mscreen="${s.id}">
              ${s.label}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="mobile-hero-stage">
        <div class="phone-fan">
          <div class="phone-frame phone-side-l">
            <div class="phone-screen">
              <img src="${item.left}" alt="Vista previa lateral izquierda de LexWave Android" data-zoom-src="${item.left}" data-zoom-alt="LexWave en Android">
            </div>
          </div>
          <div class="phone-frame phone-center">
            <div class="phone-screen">
              <img src="${item.file}" alt="${item.alt}" data-zoom-src="${item.file}" data-zoom-alt="${item.alt}">
            </div>
          </div>
          <div class="phone-frame phone-side-r">
            <div class="phone-screen">
              <img src="${item.right}" alt="Vista previa lateral derecha de LexWave Android" data-zoom-src="${item.right}" data-zoom-alt="LexWave en Android">
            </div>
          </div>
        </div>

        <p class="mobile-hero-caption">${item.caption}</p>
        <div class="chips">
          ${item.specs.map((sp) => `<span class="chip">${sp}</span>`).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-mscreen]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMobileId = btn.dataset.mscreen;
        renderMobile();
      });
    });
  };

  const render = () => {
    const mode = isMobileShowcase() ? 'mobile' : 'desktop';
    if (mode === lastMode) return;
    lastMode = mode;
    if (mode === 'mobile') {
      renderMobile();
    } else {
      renderDesktop();
    }
  };

  render();
  const mq = window.matchMedia('(max-width: 767px)');
  mq.addEventListener?.('change', render);
}

export function renderScreenshotGallery(container, envKey) {
  if (!container) return;
  const items = SCREENSHOTS[envKey] || [];
  const isAndroid = envKey === 'android';

  container.classList.toggle('mobile-grid', isAndroid);
  container.innerHTML = items.map((item) => `
    <article class="card card-lift cap-card">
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
