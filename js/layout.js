/* Layout compartido: Navbar limpia con páginas separadas + botón único Descargar, y Footer con Más herramientas */
import { APP } from './data.js';
import { iconSvg } from './icons.js';

export function detectVisitorTab() {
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
  { id: 'contacto', label: 'Contacto', href: 'contacto.html' }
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
        <a class="btn btn-p btn-sm" href="descargas.html" ${activePage === 'descargas' ? 'aria-current="page"' : ''}>
          ${iconSvg('download')} Descargar
        </a>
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
      <a href="descargas.html" class="${activePage === 'descargas' ? 'on' : ''}">
        <span>Descargar LexWave</span>
        <span class="chip accent">v${APP.version}</span>
      </a>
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
          <p class="mute" style="margin-top:10px;font-size:.86rem;max-width:28ch">
            Reproductor de música nativo, ligero y sin anuncios para teléfono y computadora.
          </p>
        </div>

        <div>
          <h5>Plataformas</h5>
          <ul>
            <li><a href="android.html">Android</a></li>
            <li><a href="linux.html">Linux PC</a></li>
            <li><a href="windows.html">Windows PC</a></li>
            <li><a href="descargas.html">Descargar v${APP.version}</a></li>
          </ul>
        </div>

        <div>
          <h5>Sitio</h5>
          <ul>
            <li><a href="index.html">Inicio</a></li>
            <li><a href="contacto.html">Contacto</a></li>
            <li><a href="${APP.releasesUrl}" target="_blank" rel="noopener noreferrer">GitHub Releases</a></li>
            <li><a href="${APP.repoUrl}" target="_blank" rel="noopener noreferrer">Repositorio</a></li>
          </ul>
        </div>

        <div>
          <h5>Más herramientas</h5>
          <ul>
            <li class="foot-tool">
              <a href="https://mercalexapp.com" target="_blank" rel="noopener noreferrer">Mercalex</a>
              <small>Marketplace local por ciudad y tienda</small>
            </li>
            <li class="foot-tool">
              <a href="https://lexmind-guias.vercel.app" target="_blank" rel="noopener noreferrer">LexMind</a>
              <small>Guías de estudio y simuladores</small>
            </li>
            <li class="foot-tool">
              <span style="color:var(--fg-muted);font-size:.88rem">LexCore Utilities</span>
              <small>Conversor de archivos y PDFs (en construcción)</small>
            </li>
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
