/* Layout compartido: Navbar anclada por páginas separadas (sin atajos de ancla), Footer y Modal de descargas */
import { APP, MODAL_PLATFORMS } from './data.js';
import { iconSvg } from './icons.js';

export function detectVisitorPlatform() {
  const ua = (navigator.userAgent || '').toLowerCase();
  if (ua.includes('android')) return 'android';
  if (ua.includes('win')) return 'windows';
  if (ua.includes('linux')) return 'arch';
  return 'android';
}

const NAV_PAGES = [
  { id: 'inicio', label: 'Inicio', href: 'index.html' },
  { id: 'android', label: 'Android', href: 'android.html', badge: 'APK', tone: 'ok' },
  { id: 'linux', label: 'Linux PC', href: 'linux.html', badge: 'x64', tone: 'ok' },
  { id: 'windows', label: 'Windows PC', href: 'windows.html', badge: 'Próximamente', tone: 'warn' },
  { id: 'descargas', label: 'Descargas', href: 'descargas.html' }
];

export function mountLayout(activePage = 'inicio') {
  const header = document.createElement('header');
  header.className = 'nav';
  header.innerHTML = `
    <div class="nav-in">
      <a class="logo" href="index.html" aria-label="LexWave, inicio">
        <span class="tile"><img src="favicon.png" alt=""></span>
        <span>LexWave</span>
      </a>

      <nav class="links" aria-label="Navegación principal">
        ${NAV_PAGES.map((p) => `
          <a href="${p.href}" class="${activePage === p.id ? 'on' : ''}" ${activePage === p.id ? 'aria-current="page"' : ''}>${p.label}</a>
        `).join('')}
      </nav>

      <div class="nav-actions">
        <button type="button" class="btn btn-p btn-sm" data-open-dl>
          ${iconSvg('download')} Descargar
        </button>
        <button type="button" class="burger" id="nav-burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-menu">
          ${iconSvg('menu')}
        </button>
      </div>
    </div>

    <div class="mobile-menu" id="mobile-menu" hidden>
      ${NAV_PAGES.map((p) => `
        <a href="${p.href}" class="${activePage === p.id ? 'on' : ''}" ${activePage === p.id ? 'aria-current="page"' : ''}>
          <span>${p.label}</span>
          ${p.badge ? `<span class="chip ${p.tone || ''}">${p.badge}</span>` : ''}
        </a>
      `).join('')}
    </div>
  `;
  document.body.prepend(header);

  const footer = document.createElement('footer');
  footer.className = 'foot';
  footer.innerHTML = `
    <div class="wrap">
      <div class="fg">
        <div>
          <a class="logo" href="index.html">
            <span class="tile"><img src="favicon.png" alt=""></span>
            <span>LexWave</span>
          </a>
          <p class="mute" style="margin-top:10px;font-size:.86rem;max-width:30ch">
            Reproductor de música nativo, ligero y sin anuncios para teléfono y computadora.
          </p>
        </div>
        <div>
          <h5>Plataformas</h5>
          <ul>
            <li><a href="android.html">Android</a></li>
            <li><a href="linux.html">Linux PC</a></li>
            <li><a href="windows.html">Windows PC</a></li>
            <li><a href="descargas.html">Todas las descargas</a></li>
          </ul>
        </div>
        <div>
          <h5>Lanzamientos</h5>
          <ul>
            <li><a href="descargas.html">Novedades v${APP.version}</a></li>
            <li><a href="${APP.releasesUrl}" target="_blank" rel="noopener noreferrer">GitHub Releases</a></li>
            <li><a href="${APP.repoUrl}" target="_blank" rel="noopener noreferrer">Repositorio</a></li>
          </ul>
        </div>
        <div>
          <h5>Proyectos</h5>
          <ul>
            <li><a href="https://mercalexapp.com" target="_blank" rel="noopener noreferrer">Mercalex</a></li>
            <li><a href="https://lexmind-guias.vercel.app" target="_blank" rel="noopener noreferrer">LexMind</a></li>
            <li><a href="mailto:${APP.contactEmail}">${APP.contactEmail}</a></li>
          </ul>
        </div>
      </div>
      <div class="legal">
        <span>LexWave v${APP.version} · Proyecto independiente.</span>
        <span class="mono">0 anuncios · Sin cuentas · Audio 64-bit</span>
      </div>
    </div>
  `;
  document.body.appendChild(footer);

  setupNavInteractions(header);
  setupDownloadModal(activePage);
}

function setupNavInteractions(header) {
  const burger = header.querySelector('#nav-burger');
  const mobMenu = header.querySelector('#mobile-menu');

  const closeMob = () => {
    mobMenu.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    burger.innerHTML = iconSvg('menu');
  };

  burger.addEventListener('click', () => {
    const opening = mobMenu.hidden;
    mobMenu.hidden = !opening;
    burger.setAttribute('aria-expanded', String(opening));
    burger.innerHTML = iconSvg(opening ? 'x' : 'menu');
  });

  mobMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMob));

  document.addEventListener('click', (e) => {
    if (!header.contains(e.target) && !mobMenu.hidden) closeMob();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobMenu.hidden) closeMob();
  });
}

function setupDownloadModal(activePage) {
  const pageDefault = activePage === 'linux'
    ? 'arch'
    : ['android', 'windows'].includes(activePage)
      ? activePage
      : detectVisitorPlatform();

  let currentId = pageDefault;
  let ov = null;

  const close = () => {
    if (!ov) return;
    ov.remove();
    ov = null;
    document.documentElement.style.overflow = '';
  };

  const renderModal = () => {
    const p = MODAL_PLATFORMS.find((x) => x.id === currentId) || MODAL_PLATFORMS[0];
    const box = ov.querySelector('.modal-box');
    box.innerHTML = `
      <button type="button" class="modal-close" aria-label="Cerrar">${iconSvg('x')}</button>
      <span class="badge"><i class="dot ${p.statusTone === 'warn' ? 'warn' : ''}"></i>v${APP.version} · ${p.arch}</span>
      <h3 style="font-size:1.35rem;margin-top:12px">Descargar LexWave</h3>
      <div class="ptabs" role="tablist" aria-label="Elegir plataforma">
        ${MODAL_PLATFORMS.map((item) => `
          <button type="button" role="tab" aria-selected="${item.id === currentId}" class="ptab ${item.id === currentId ? 'on' : ''}" data-pid="${item.id}">
            ${item.label}
          </button>
        `).join('')}
      </div>
      <div class="chips">
        <span class="chip accent">v${APP.version}</span>
        <span class="chip">${p.size}</span>
        <span class="chip">${p.arch}</span>
      </div>
      <ol class="steps-list">${p.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
      ${p.cmd ? `
        <div class="cmd-box" style="margin-bottom:12px">
          <code>${p.cmd}</code>
          <button type="button" class="copy-btn" data-copy="${p.cmd.replace(/"/g, '&quot;')}">Copiar</button>
        </div>
      ` : ''}
      ${p.sha256 ? `
        <details class="sha-details" style="margin-bottom:14px">
          <summary>Verificar SHA-256</summary>
          <div class="sha-box">
            <code>${p.sha256}</code>
            <button type="button" class="copy-btn" data-copy="${p.sha256}">Copiar hash</button>
          </div>
        </details>
      ` : ''}
      <div style="display:grid;gap:8px;margin-top:14px">
        ${p.url
          ? `<a class="btn btn-p" href="${p.url}" rel="noopener noreferrer">${iconSvg('download')} Descargar ${p.label} (${p.size})</a>`
          : `<a class="btn btn-s" href="${APP.releasesUrl}" target="_blank" rel="noopener noreferrer">${iconSvg('external')} Ver estado en GitHub Releases</a>`}
        ${p.altUrl ? `<a class="btn btn-s btn-sm" href="${p.altUrl}" rel="noopener noreferrer">${p.altLabel}</a>` : ''}
        <a class="btn btn-g btn-sm" href="${p.page}">Abrir sección de ${p.label}</a>
      </div>
    `;

    box.querySelector('.modal-close').addEventListener('click', close);
    box.querySelectorAll('[data-pid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentId = btn.dataset.pid;
        renderModal();
      });
    });
  };

  const open = (pid) => {
    currentId = pid || pageDefault;
    if (ov) close();
    ov = document.createElement('div');
    ov.className = 'modal-ov';
    ov.innerHTML = '<div class="modal-box" role="dialog" aria-modal="true" aria-label="Descargar LexWave"></div>';
    ov.addEventListener('mousedown', (e) => {
      if (e.target === ov) close();
    });
    document.body.appendChild(ov);
    document.documentElement.style.overflow = 'hidden';
    renderModal();
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-dl]');
    if (trigger) {
      e.preventDefault();
      open(trigger.dataset.openDl || pageDefault);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ov) close();
  });
}
