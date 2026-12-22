/* Inicialización de vistas, detección de plataforma, fichas, descargas y contacto */
import { APP, PACKAGES, DSP_SPECS, ARCH_SPECS, ECOSYSTEM, CHANGELOG } from './data.js';
import { iconSvg } from './icons.js';
import { mountLayout, detectVisitorPlatform } from './layout.js';
import { mountHeroShowcase, renderScreenshotGallery, setupGlobalLightbox, observeReveals } from './screenshots.js';

export function initPage(pageId) {
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('anim');
  }

  mountLayout(pageId);
  setupGlobalLightbox();
  setupCopyButtons();

  if (pageId === 'inicio') {
    setupHeroDownloadButton();
    mountHeroShowcase('hero-showcase');
    mountDspSpecs('dsp-specs');
    mountArchSpecs('arch-specs');
    mountEnvironmentCards('env-cards');
    mountPackageList('home-downloads', 'all', pageId);
    mountEcosystem('ecosystem-grid');
    mountContactForm('contact-form-wrap');
  } else if (['android', 'linux', 'windows'].includes(pageId)) {
    const galleryEl = document.getElementById('env-gallery');
    if (galleryEl) renderScreenshotGallery(galleryEl, pageId);
    const dlEl = document.getElementById('env-download');
    if (dlEl) mountPackageList('env-download', pageId, pageId);
  } else if (pageId === 'descargas') {
    mountPackageList('all-downloads', 'all', pageId);
    mountChangelog('changelog-list');
  }

  observeReveals(document);
}

function setupHeroDownloadButton() {
  const btn = document.getElementById('hero-dl-btn');
  if (!btn) return;
  const detected = detectVisitorPlatform();
  const labels = {
    android: 'Descargar para Android',
    arch: 'Descargar para Linux',
    windows: 'Ver versión para Windows'
  };
  btn.innerHTML = `${iconSvg('download')} ${labels[detected] || 'Descargar LexWave'}`;
  btn.dataset.openDl = detected;
}

function setupCopyButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    navigator.clipboard?.writeText(btn.dataset.copy);
    const orig = btn.textContent;
    btn.textContent = 'Copiado';
    setTimeout(() => { btn.textContent = orig; }, 1600);
  });
}

function mountDspSpecs(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = DSP_SPECS.map((s) => `
    <article class="spec-cell">
      <span class="spec-k">${s.code}</span>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </article>
  `).join('');
}

function mountArchSpecs(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = ARCH_SPECS.map((a) => `
    <article class="arch-cell">
      <span class="arch-val">${a.metric}</span>
      <h3>${a.title}</h3>
      <p>${a.desc}</p>
    </article>
  `).join('');
}

function mountEnvironmentCards(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const envs = [
    {
      title: 'Android',
      href: 'android.html',
      icon: 'phone',
      badge: 'Disponible · APK',
      tone: 'ok',
      desc: 'Interfaz fluida y oscura para ahorrar batería, audio directo por USB-C, Android Auto y widgets.',
      cta: 'Ver versión Android'
    },
    {
      title: 'Linux PC',
      href: 'linux.html',
      icon: 'terminal',
      badge: 'Disponible · x64',
      tone: 'ok',
      desc: 'Aplicación nativa rápida y ligera para Arch, Ubuntu, Fedora y otras distros, con controles del sistema.',
      cta: 'Ver versión Linux PC'
    },
    {
      title: 'Windows PC',
      href: 'windows.html',
      icon: 'monitor',
      badge: 'Próximamente',
      tone: 'warn',
      desc: 'Misma experiencia que en Linux para Windows 10 y 11, con teclas multimedia y Discord.',
      cta: 'Ver versión Windows PC'
    }
  ];

  el.innerHTML = envs.map((env) => `
    <a class="card env-card rv" href="${env.href}">
      <div class="env-top">
        <span class="ico">${iconSvg(env.icon)}</span>
        <span class="chip ${env.tone}">${env.badge}</span>
      </div>
      <h3>${env.title}</h3>
      <p>${env.desc}</p>
      <div class="env-foot">
        <span>${env.cta}</span>
        ${iconSvg('arrow')}
      </div>
    </a>
  `).join('');
}

function mountPackageList(id, filter = 'all', pageId = 'inicio') {
  const el = document.getElementById(id);
  if (!el) return;

  const list = filter === 'all'
    ? PACKAGES
    : PACKAGES.filter((p) => p.platform === filter);

  const titleMap = {
    all: `Descargas oficiales — v${APP.version}`,
    android: `Descargas para Android — v${APP.version}`,
    linux: `Descargas para Linux PC — v${APP.version}`,
    windows: `Versión para Windows PC — v${APP.version}`
  };

  el.innerHTML = `
    <div class="pkg-panel rv in">
      <div class="pkg-head">
        <div>
          <h3>${titleMap[filter] || titleMap.all}</h3>
          <p>Descarga directa y sin anuncios. Incluye verificación opcional SHA-256 para comprobar cada archivo.</p>
        </div>
        <div class="chips">
          <span class="chip accent">v${APP.version}</span>
          <a class="btn btn-g btn-sm" href="${APP.changelogUrl}" target="_blank" rel="noopener noreferrer">Notas de versión ${iconSvg('external')}</a>
        </div>
      </div>

      <div class="pkg-list">
        ${list.map((p) => `
          <div class="pkg-row">
            <div class="pkg-main">
              <div class="pkg-info">
                <div class="pkg-title">
                  <strong>${p.name}</strong>
                  <span class="chip ${p.badgeTone}">${p.badge}</span>
                  <span class="chip">${p.format}</span>
                </div>
                <span class="pkg-sub">${p.req}</span>
              </div>
              <div class="pkg-meta">
                <span class="pkg-size">${p.size}</span>
                ${p.url
                  ? `<a class="btn btn-p btn-sm" href="${p.url}" rel="noopener noreferrer">${iconSvg('download')} Descargar</a>`
                  : `<a class="btn btn-s btn-sm" href="${APP.releasesUrl}" target="_blank" rel="noopener noreferrer">GitHub Releases ${iconSvg('external')}</a>`}
              </div>
            </div>

            ${p.cmd ? `
              <div class="cmd-box">
                <code>${p.cmd}</code>
                <button type="button" class="copy-btn" data-copy="${p.cmd.replace(/"/g, '&quot;')}">Copiar comando</button>
              </div>
            ` : ''}

            ${p.sha256 ? `
              <details class="sha-details">
                <summary>Verificar SHA-256</summary>
                <div class="sha-box">
                  <code>${p.sha256}</code>
                  <button type="button" class="copy-btn" data-copy="${p.sha256}">Copiar hash</button>
                </div>
              </details>
            ` : ''}
          </div>
        `).join('')}
      </div>

      <div class="pkg-foot">
        <span>Sin cuentas · Sin suscripciones · Sin anuncios</span>
        ${pageId === 'descargas'
          ? `<a class="btn btn-g btn-sm" href="${APP.releasesUrl}" target="_blank" rel="noopener noreferrer">Ver en GitHub Releases ${iconSvg('external')}</a>`
          : `<a class="btn btn-g btn-sm" href="descargas.html">Ver historial de cambios ${iconSvg('arrow')}</a>`}
      </div>
    </div>
  `;
}

function mountEcosystem(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = ECOSYSTEM.map((item) => `
    <article class="card rv" style="display:flex;flex-direction:column;gap:12px">
      <div class="env-top">
        <span class="ico">${iconSvg(item.icon)}</span>
        <span class="chip">${item.tag}</span>
      </div>
      <h3 style="font-size:1.06rem">${item.name}</h3>
      <p class="mute" style="font-size:.88rem;flex:1">${item.desc}</p>
      <div class="chips">${item.chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>
      ${item.url ? `<a class="btn btn-s btn-sm" style="margin-top:4px;align-self:flex-start" href="${item.url}" ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>Abrir ${item.name} ${iconSvg('external')}</a>` : ''}
    </article>
  `).join('');
}

function mountChangelog(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = CHANGELOG.map((item) => `
    <article class="cl-item rv">
      <div class="cl-top">
        <h4>LexWave v${item.v} — ${item.title}</h4>
        <span class="chip ${item.date === 'Actual' ? 'accent' : ''}">${item.date}</span>
      </div>
      <p>${item.desc}</p>
      <div class="chips">${item.chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>
    </article>
  `).join('');
}

function mountContactForm(id) {
  const el = document.getElementById(id);
  if (!el) return;

  const renderForm = (state = 'idle', mailHref = '', sender = '') => {
    if (state === 'sent' || state === 'mailto') {
      el.innerHTML = `
        <div class="card">
          <span class="ico">${iconSvg('check')}</span>
          <h3 style="font-size:1.25rem;margin-top:14px">${state === 'sent' ? 'Mensaje enviado' : 'Correo listo para enviar'}</h3>
          <p class="mute" style="margin-top:8px;font-size:.92rem">
            ${state === 'sent'
              ? `Gracias, ${sender}. Tu mensaje se envió directamente a ${APP.contactEmail}.`
              : `Se abrió tu aplicación de correo hacia ${APP.contactEmail}.`}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px">
            ${state === 'mailto' ? `<a class="btn btn-p btn-sm" href="${mailHref}">${iconSvg('mail')} Abrir correo</a>` : ''}
            <button type="button" class="btn btn-s btn-sm" id="ct-reset">Enviar otro mensaje</button>
          </div>
        </div>
      `;
      el.querySelector('#ct-reset').addEventListener('click', () => renderForm('idle'));
      return;
    }

    el.innerHTML = `
      <form class="card" id="ct-form" novalidate>
        <div class="grid-2" style="gap:12px">
          <div class="fld">
            <label for="ct-n">Nombre</label>
            <input id="ct-n" class="inp" autocomplete="name" required>
            <span class="err-txt" id="err-n"></span>
          </div>
          <div class="fld">
            <label for="ct-m">Correo electrónico</label>
            <input id="ct-m" type="email" class="inp" autocomplete="email" required>
            <span class="err-txt" id="err-m"></span>
          </div>
        </div>
        <div class="fld">
          <label for="ct-t">Mensaje</label>
          <textarea id="ct-t" class="inp" rows="4" required></textarea>
          <span class="err-txt" id="err-t"></span>
        </div>
        <button type="submit" class="btn btn-p" id="ct-sub">${iconSvg('send')} Enviar mensaje</button>
      </form>
    `;

    const form = el.querySelector('#ct-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = form.querySelector('#ct-n').value.trim();
      const mail = form.querySelector('#ct-m').value.trim();
      const msg = form.querySelector('#ct-t').value.trim();
      form.querySelector('#err-n').textContent = name ? '' : 'Escribe tu nombre.';
      form.querySelector('#err-m').textContent = /^\S+@\S+\.\S+$/.test(mail) ? '' : 'Escribe un correo electrónico válido.';
      form.querySelector('#err-t').textContent = msg.length >= 5 ? '' : 'Escribe al menos 5 caracteres.';
      if (!name || !/^\S+@\S+\.\S+$/.test(mail) || msg.length < 5) return;

      const subj = `[LexWave] Mensaje de ${name}`;
      const href = `mailto:${APP.contactEmail}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(`Nombre: ${name}\nCorreo: ${mail}\n\n${msg}`)}`;
      const btn = form.querySelector('#ct-sub');
      btn.disabled = true;
      btn.textContent = 'Enviando...';

      if (location.protocol === 'http:' || location.protocol === 'https:') {
        try {
          const res = await fetch(`https://formsubmit.co/ajax/${APP.contactEmail}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email: mail, message: msg, _subject: subj, _replyto: mail, _captcha: 'false' })
          });
          if (res.ok) {
            renderForm('sent', href, name);
            return;
          }
        } catch (_) {}
      }
      window.location.href = href;
      renderForm('mailto', href, name);
    });
  };

  renderForm('idle');
}
