/* Layout compartido: Navbar con menu de entornos (Android, Linux PC, Windows PC), Footer y Modal */
import { APP, PLATFORMS } from './data.js';
import { iconSvg } from './icons.js';

export function mountLayout(activePage = 'inicio') {
  const ambient = document.createElement('div');
  ambient.className = 'ambient';
  ambient.setAttribute('aria-hidden', 'true');
  ambient.innerHTML = '<div class="blob b1"></div><div class="blob b2"></div>';
  document.body.prepend(ambient);

  const prog = document.createElement('div');
  prog.className = 'progress';
  prog.setAttribute('aria-hidden', 'true');
  document.body.prepend(prog);

  const isPlatform = ['android', 'linux', 'windows'].includes(activePage);

  const header = document.createElement('header');
  header.className = 'nav';
  header.innerHTML = `
    <div class="nav-in">
      <a class="logo" href="index.html" aria-label="LexWave, inicio">
        <span class="tile"><img src="favicon.png" alt=""></span>
        <span class="wm-txt">Lex<b>Wave</b></span>
      </a>

      <nav class="links" aria-label="Navegacion principal">
        <a href="index.html" class="${activePage === 'inicio' ? 'on' : ''}">Inicio</a>

        <div class="nav-drop" id="env-drop">
          <button type="button" class="nav-drop-btn ${isPlatform ? 'on' : ''}" aria-expanded="false" aria-controls="env-menu">
            Entornos ${iconSvg('chev')}
          </button>
          <div class="nav-drop-menu" id="env-menu" hidden>
            <a class="nav-drop-item ${activePage === 'android' ? 'on' : ''}" href="android.html">
              <span class="mini-ico">${iconSvg('phone')}</span>
              <div>
                <strong>Android</strong>
                <span>APK arm64 / armeabi-v7a · 120 Hz</span>
              </div>
            </a>
            <a class="nav-drop-item ${activePage === 'linux' ? 'on' : ''}" href="linux.html">
              <span class="mini-ico">${iconSvg('terminal')}</span>
              <div>
                <strong>Linux PC</strong>
                <span>Arch .pkg.tar.zst y portatil .tar.zst</span>
              </div>
            </a>
            <a class="nav-drop-item ${activePage === 'windows' ? 'on' : ''}" href="windows.html">
              <span class="mini-ico">${iconSvg('monitor')}</span>
              <div>
                <strong>Windows PC</strong>
                <span>Nativo x64 C++17 + WASAPI</span>
              </div>
            </a>
          </div>
        </div>

        <a href="index.html#caracteristicas">Funciones</a>
        <a href="index.html#comparativa">Comparativa</a>
        <a href="descargas.html" class="${activePage === 'descargas' ? 'on' : ''}">Descargas</a>
        <a href="index.html#contacto">Contacto</a>
      </nav>

      <button type="button" class="btn btn-p btn-sm" data-open-dl>
        ${iconSvg('download')} Descargar
      </button>

      <button type="button" class="burger" id="nav-burger" aria-label="Abrir menu" aria-expanded="false">
        ${iconSvg('menu')}
      </button>
    </div>

    <div class="mobile-menu" id="mobile-menu" hidden>
      <a href="index.html" class="${activePage === 'inicio' ? 'on' : ''}">Inicio</a>
      <span class="sub-lbl">Entornos</span>
      <a href="android.html" class="${activePage === 'android' ? 'on' : ''}">Android <span class="chip ok">APK</span></a>
      <a href="linux.html" class="${activePage === 'linux' ? 'on' : ''}">Linux PC <span class="chip ok">Arch / x64</span></a>
      <a href="windows.html" class="${activePage === 'windows' ? 'on' : ''}">Windows PC <span class="chip warn">x64</span></a>
      <span class="sub-lbl">Secciones</span>
      <a href="index.html#caracteristicas">Funciones</a>
      <a href="index.html#comparativa">Comparativa</a>
      <a href="descargas.html" class="${activePage === 'descargas' ? 'on' : ''}">Descargas y Novedades</a>
      <a href="index.html#contacto">Contacto</a>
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
            <span class="wm-txt">Lex<b>Wave</b></span>
          </a>
          <p class="mute" style="margin-top:10px;font-size:.9rem">Tu musica. Tu sonido. Nativo en movil y escritorio.</p>
        </div>
        <div>
          <h5>Entornos</h5>
          <ul>
            <li><a href="android.html">LexWave Android</a></li>
            <li><a href="linux.html">LexWave Linux PC</a></li>
            <li><a href="windows.html">LexWave Windows PC</a></li>
            <li><a href="descargas.html">Todas las descargas</a></li>
          </ul>
        </div>
        <div>
          <h5>Producto</h5>
          <ul>
            <li><a href="index.html#caracteristicas">Motor DSP y funciones</a></li>
            <li><a href="index.html#capturas">Galeria de capturas</a></li>
            <li><a href="index.html#comparativa">Comparativa</a></li>
          </ul>
        </div>
        <div>
          <h5>Ecosistema</h5>
          <ul>
            <li><a href="https://mercalexapp.com" target="_blank" rel="noopener noreferrer">Mercalex</a></li>
            <li><a href="https://lexmind-guias.vercel.app" target="_blank" rel="noopener noreferrer">LexMind</a></li>
            <li><a href="${APP.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub Releases</a></li>
            <li><a href="index.html#contacto">Contacto</a></li>
          </ul>
        </div>
      </div>
      <p class="legal">LexWave v${APP.version} es un proyecto independiente en desarrollo activo. Sin afiliacion con Spotify, Apple Music, Tidal o YouTube.</p>
    </div>
  `;
  document.body.appendChild(footer);

  setupNavInteractions(header);
  setupDownloadModal(activePage);
}

function setupNavInteractions(header) {
  const drop = header.querySelector('#env-drop');
  const dropBtn = drop.querySelector('.nav-drop-btn');
  const dropMenu = drop.querySelector('#env-menu');
  const burger = header.querySelector('#nav-burger');
  const mobMenu = header.querySelector('#mobile-menu');

  const closeDrop = () => {
    drop.classList.remove('open');
    dropBtn.setAttribute('aria-expanded', 'false');
    dropMenu.hidden = true;
  };

  dropBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const opening = dropMenu.hidden;
    dropMenu.hidden = !opening;
    drop.classList.toggle('open', opening);
    dropBtn.setAttribute('aria-expanded', String(opening));
  });

  burger.addEventListener('click', () => {
    const opening = mobMenu.hidden;
    mobMenu.hidden = !opening;
    burger.setAttribute('aria-expanded', String(opening));
    burger.innerHTML = iconSvg(opening ? 'x' : 'menu');
  });

  mobMenu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobMenu.hidden = true;
      burger.setAttribute('aria-expanded', 'false');
      burger.innerHTML = iconSvg('menu');
    });
  });

  document.addEventListener('click', (e) => {
    if (!drop.contains(e.target)) closeDrop();
    if (!header.contains(e.target) && !mobMenu.hidden) {
      mobMenu.hidden = true;
      burger.setAttribute('aria-expanded', 'false');
      burger.innerHTML = iconSvg('menu');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrop();
  });

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function setupDownloadModal(activePage) {
  const defaultId = ['android', 'linux', 'windows'].includes(activePage) ? activePage : 'android';
  let currentId = defaultId;
  let ov = null;

  const renderModal = () => {
    const p = PLATFORMS.find((x) => x.id === currentId) || PLATFORMS[0];
    const box = ov.querySelector('.modal-box');
    box.innerHTML = `
      <button type="button" class="modal-close" aria-label="Cerrar">${iconSvg('x')}</button>
      <span class="badge"><i class="dot ${p.statusTone === 'warn' ? 'warn' : ''}"></i>Version ${APP.version}</span>
      <h3 style="font-size:1.65rem;margin-top:12px">Descargar LexWave</h3>
      <div class="ptabs" role="tablist" aria-label="Elegir plataforma">
        ${PLATFORMS.map((item) => `
          <button type="button" role="tab" aria-selected="${item.id === currentId}" class="ptab ${item.id === currentId ? 'on' : ''}" data-pid="${item.id}">
            ${item.label}
          </button>
        `).join('')}
      </div>
      <div class="chips">
        <span class="chip vi">v${APP.version}</span>
        <span class="chip">${p.size}</span>
        <span class="chip">${p.arch}</span>
      </div>
      <ol class="steps-list">${p.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
      ${p.cmd ? `<div class="cmd-box"><code>${p.cmd}</code><button type="button" class="copy-btn" data-copy="${p.cmd.replace(/"/g, '&quot;')}">Copiar</button></div>` : ''}
      <div style="display:grid;gap:10px;margin-top:18px">
        ${p.url
          ? `<a class="btn btn-p" href="${p.url}" rel="noopener noreferrer">${iconSvg('download')} Descargar ${p.label} (${p.size})</a>`
          : `<a class="btn btn-s" href="${APP.releasesUrl}" target="_blank" rel="noopener noreferrer">${iconSvg('globe')} Ver estado en GitHub Releases</a>`}
        ${p.altUrl ? `<a class="btn btn-s btn-sm" href="${p.altUrl}" rel="noopener noreferrer">${p.altLabel}</a>` : ''}
        <a class="btn btn-s btn-sm" href="${p.page}">Ver vista completa de ${p.label}</a>
      </div>
    `;

    box.querySelector('.modal-close').addEventListener('click', close);
    box.querySelectorAll('[data-pid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentId = btn.dataset.pid;
        renderModal();
      });
    });
    const cp = box.querySelector('[data-copy]');
    if (cp) {
      cp.addEventListener('click', () => {
        navigator.clipboard?.writeText(cp.dataset.copy);
        cp.textContent = 'Copiado';
        setTimeout(() => { cp.textContent = 'Copiar'; }, 1600);
      });
    }
  };

  const close = () => {
    if (!ov) return;
    ov.remove();
    ov = null;
    document.documentElement.style.overflow = '';
  };

  const open = (pid) => {
    if (pid) currentId = pid;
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
      open(trigger.dataset.openDl || defaultId);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ov) close();
  });
}
