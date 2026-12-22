/* Inicialización de vistas, pestañas de descargas por dispositivo, fichas y contacto */
import { APP, DOWNLOAD_TABS, DSP_SPECS, ARCH_SPECS, CHANGELOG } from './data.js';
import { iconSvg } from './icons.js';
import { mountLayout, detectVisitorTab } from './layout.js';
import { mountHeroShowcase, renderScreenshotGallery, setupGlobalLightbox } from './screenshots.js';

export function initPage(pageId) {
  mountLayout(pageId);
  setupGlobalLightbox();
  setupCopyButtons();

  if (pageId === 'inicio') {
    setupHeroDownloadLink();
    mountHeroShowcase('hero-showcase');
    mountDspSpecs('dsp-specs');
    mountArchSpecs('arch-specs');
    mountEnvironmentCards('env-cards');
  } else if (['android', 'linux', 'windows'].includes(pageId)) {
    const galleryEl = document.getElementById('env-gallery');
    if (galleryEl) renderScreenshotGallery(galleryEl, pageId);
  } else if (pageId === 'descargas') {
    mountDownloadTabs('downloads-hub');
    mountChangelog('changelog-list');
  } else if (pageId === 'contacto') {
    mountContactForm('contact-form-wrap');
  }
}

function setupHeroDownloadLink() {
  const link = document.getElementById('hero-dl-link');
  if (!link) return;
  const tab = detectVisitorTab();
  const labels = {
    android: 'Descargar para Android',
    arch: 'Descargar para Linux',
    windows: 'Ver versión para Windows'
  };
  link.innerHTML = `${iconSvg('download')} ${labels[tab] || 'Descargar LexWave'}`;
  link.href = `descargas.html?os=${tab}`;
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
    <article class="card card-lift bento-card">
      <div class="bento-head">
        <span class="ico">${iconSvg(s.ic)}</span>
        <span class="bento-k">${s.code}</span>
      </div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </article>
  `).join('');
}

function mountArchSpecs(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = ARCH_SPECS.map((a) => `
    <article class="card card-lift bento-card">
      <div class="bento-head">
        <span class="metric-val">${a.metric}</span>
        <span class="ico">${iconSvg(a.ic)}</span>
      </div>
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
      desc: 'Interfaz fluida y oscura para cuidar la batería, audio directo por USB-C, Radio 3D, Podcasts y Android Auto.',
      cta: 'Explorar Android'
    },
    {
      title: 'Linux PC',
      href: 'linux.html',
      icon: 'terminal',
      badge: 'Disponible · x64',
      tone: 'ok',
      desc: 'Aplicación nativa rápida y ligera para Arch, Ubuntu, Fedora y otras distros, con controles del sistema.',
      cta: 'Explorar Linux PC'
    },
    {
      title: 'Windows PC',
      href: 'windows.html',
      icon: 'monitor',
      badge: 'Próximamente',
      tone: 'warn',
      desc: 'Misma experiencia que en Linux para Windows 10 y 11, con teclas multimedia y estado en Discord.',
      cta: 'Explorar Windows PC'
    }
  ];

  el.innerHTML = envs.map((env) => `
    <a class="card card-lift env-card" href="${env.href}">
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

function mountDownloadTabs(id) {
  const root = document.getElementById(id);
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const queryOs = params.get('os');
  const validIds = DOWNLOAD_TABS.map((t) => t.id);
  let activeId = validIds.includes(queryOs) ? queryOs : detectVisitorTab();

  const render = () => {
    const tab = DOWNLOAD_TABS.find((t) => t.id === activeId) || DOWNLOAD_TABS[0];

    root.innerHTML = `
      <div class="dl-tabs" role="tablist" aria-label="Elegir dispositivo">
        ${DOWNLOAD_TABS.map((t) => `
          <button type="button" role="tab" aria-selected="${t.id === activeId}" class="dl-tab ${t.id === activeId ? 'on' : ''}" data-dl-tab="${t.id}">
            <span class="ico">${iconSvg(t.icon)}</span>
            <span>
              <strong>${t.label}</strong>
              <small>${t.short}</small>
            </span>
          </button>
        `).join('')}
      </div>

      <div class="dl-stage" role="tabpanel">
        <div class="dl-stage-top">
          <div>
            <span class="badge"><i class="dot ${tab.statusTone === 'warn' ? 'warn' : ''}"></i>v${APP.version} · ${tab.status}</span>
            <h2>${tab.title}</h2>
            <p class="mute" style="margin-top:6px;max-width:58ch">${tab.desc}</p>
          </div>
          <a class="btn btn-s btn-sm" href="${tab.page}">Ver detalles de ${tab.label} ${iconSvg('arrow')}</a>
        </div>

        <div class="dl-stage-grid">
          <div class="dl-links-stack">
            ${tab.files.map((f) => `
              <div class="dl-link-card">
                <div class="dl-link-row">
                  <div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:4px">
                      <strong style="font-size:1rem">${f.name}</strong>
                      <span class="chip ${f.badgeTone}">${f.badge}</span>
                    </div>
                    <p class="mute" style="font-size:.85rem">${f.sub}</p>
                  </div>
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="mono" style="font-size:.82rem;color:var(--fg-secondary)">${f.size}</span>
                    ${f.url
                      ? `<a class="btn btn-p btn-sm" href="${f.url}" rel="noopener noreferrer">${iconSvg('download')} Descargar</a>`
                      : `<a class="btn btn-s btn-sm" href="${APP.releasesUrl}" target="_blank" rel="noopener noreferrer">GitHub Releases ${iconSvg('external')}</a>`}
                  </div>
                </div>

                ${f.cmd ? `
                  <div class="cmd-box">
                    <code>${f.cmd}</code>
                    <button type="button" class="copy-btn" data-copy="${f.cmd.replace(/"/g, '&quot;')}">Copiar comando</button>
                  </div>
                ` : ''}

                ${f.sha256 ? `
                  <details class="sha-details">
                    <summary>Verificar SHA-256</summary>
                    <div class="sha-box">
                      <code>${f.sha256}</code>
                      <button type="button" class="copy-btn" data-copy="${f.sha256}">Copiar hash</button>
                    </div>
                  </details>
                ` : ''}
              </div>
            `).join('')}
          </div>

          <div class="card" style="background:rgba(7,9,13,0.55)">
            <span class="eyebrow" style="margin-bottom:14px">Instalación rápida</span>
            <ol class="steps-list">
              ${tab.steps.map((s) => `<li>${s}</li>`).join('')}
            </ol>
            <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;gap:8px">
              <a class="btn btn-g btn-sm" href="${APP.changelogUrl}" target="_blank" rel="noopener noreferrer">Notas v${APP.version} ${iconSvg('external')}</a>
              <a class="btn btn-g btn-sm" href="${APP.releasesUrl}" target="_blank" rel="noopener noreferrer">Todos los archivos ${iconSvg('external')}</a>
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-dl-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.dlTab;
        const url = new URL(window.location.href);
        url.searchParams.set('os', activeId);
        window.history.replaceState({}, '', url);
        render();
      });
    });
  };

  render();
}

function mountChangelog(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = CHANGELOG.map((item) => `
    <article class="card cl-item">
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
          <textarea id="ct-t" class="inp" rows="5" required></textarea>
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
