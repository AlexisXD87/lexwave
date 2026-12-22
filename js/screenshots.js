/* Galeria de capturas reales (sin recrear la app en codigo) */
import { SCREENSHOTS } from './data.js';
import { iconSvg } from './icons.js';

export function renderScreenshotGallery(container, envKey) {
  if (!container) return;
  const items = SCREENSHOTS[envKey] || [];
  const isAndroid = envKey === 'android';

  container.innerHTML = items.map((item) => `
    <article class="cap-card rv">
      <div class="cap-frame ${isAndroid ? 'android' : 'desktop'}">
        ${isAndroid ? '' : `
          <div class="cap-winbar">
            <span class="cap-dots"><i></i><i></i><i></i></span>
            <span>${item.windowTitle}</span>
          </div>
        `}
        <img class="cap-img" src="${item.file}" alt="${item.title}" loading="lazy">
        <div class="cap-placeholder" hidden>
          <span class="ico">${iconSvg('image')}</span>
          <strong style="font-size:.94rem">Espacio listo para captura real</strong>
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
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });
}

export function mountTabbedGallery(containerId) {
  const root = document.getElementById(containerId);
  if (!root) return;

  const tabs = [
    { id: 'android', label: 'Android', icon: 'phone' },
    { id: 'linux', label: 'Linux PC', icon: 'terminal' },
    { id: 'windows', label: 'Windows PC', icon: 'monitor' }
  ];

  root.innerHTML = `
    <div class="cap-tabs" role="tablist" aria-label="Capturas por entorno">
      ${tabs.map((t, i) => `
        <button type="button" role="tab" aria-selected="${i === 0}" class="cap-tab ${i === 0 ? 'on' : ''}" data-env="${t.id}">
          ${iconSvg(t.icon)} ${t.label}
        </button>
      `).join('')}
    </div>
    <div class="cap-grid" id="cap-grid-target"></div>
  `;

  const grid = root.querySelector('#cap-grid-target');
  const setEnv = (env) => {
    root.querySelectorAll('.cap-tab').forEach((btn) => {
      const on = btn.dataset.env === env;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-selected', String(on));
    });
    renderScreenshotGallery(grid, env);
    observeReveals(grid);
  };

  root.querySelectorAll('.cap-tab').forEach((btn) => {
    btn.addEventListener('click', () => setEnv(btn.dataset.env));
  });

  setEnv('android');
}

function openLightbox(src, alt) {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Cerrar imagen">${iconSvg('x')}</button>
    <img src="${src}" alt="${alt}">
  `;
  const close = () => lb.remove();
  lb.querySelector('.lightbox-close').addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); }, { once: true });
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
