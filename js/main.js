/* Inicialización de vistas, estudio EQ Android, centro de descargas y contacto */
import { APP, DOWNLOAD_TABS, ANDROID_EQ_SCREENS, DSP_SPECS, ARCH_SPECS, CHANGELOG } from './data.js';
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
  } else if (pageId === 'android') {
    mountAndroidEqStudio('android-eq-studio');
    const galleryEl = document.getElementById('env-gallery');
    if (galleryEl) renderScreenshotGallery(galleryEl, 'android');
  } else if (['linux', 'windows'].includes(pageId)) {
    const galleryEl = document.getElementById('env-gallery');
    if (galleryEl) renderScreenshotGallery(galleryEl, pageId);
  } else if (pageId === 'descargas') {
    mountDownloadTabs('downloads-hub');
    mountChangelog('changelog-list');
  } else if (pageId === 'contacto') {
    mountContactStudio('contact-studio');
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

function mountAndroidEqStudio(id) {
  const root = document.getElementById(id);
  if (!root) return;

  let activeId = ANDROID_EQ_SCREENS[1].id;

  const render = () => {
    const current = ANDROID_EQ_SCREENS.find((x) => x.id === activeId) || ANDROID_EQ_SCREENS[0];
    root.innerHTML = `
      <div class="eq-studio">
        <div class="eq-phone-col">
          <div class="phone-frame">
            <div class="phone-screen">
              <img src="${current.file}" alt="${current.tag} — ${current.title}" data-zoom-src="${current.file}" data-zoom-alt="${current.tag}: ${current.title}">
            </div>
          </div>
          <span class="eq-phone-caption">${current.tag} · Toca la pantalla para ampliar</span>
        </div>

        <div class="eq-modules" role="tablist" aria-label="Funciones del ecualizador en Android">
          ${ANDROID_EQ_SCREENS.map((item) => `
            <button type="button" role="tab" aria-selected="${item.id === activeId}" class="eq-mod ${item.id === activeId ? 'on' : ''}" data-eq-id="${item.id}">
              <span class="eq-mod-tag">${item.tag}</span>
              <strong>${item.title}</strong>
              <p>${item.desc}</p>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-eq-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.eqId;
        render();
      });
    });
  };

  render();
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
      desc: 'Interfaz fluida y oscura para cuidar la batería, estudio de ecualización completo, Radio 3D, Podcasts y Android Auto.',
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

  const renderPreview = (tab) => {
    if (tab.previewType === 'phone') {
      return `
        <div class="dl-preview-box">
          <div class="dl-preview-phone">
            <img src="${tab.previewSrc}" alt="${tab.previewAlt}" data-zoom-src="${tab.previewSrc}" data-zoom-alt="${tab.previewAlt}">
          </div>
        </div>
      `;
    }
    if (tab.previewType === 'desktop') {
      return `
        <div class="dl-preview-box">
          <div class="dl-preview-desktop">
            <img src="${tab.previewSrc}" alt="${tab.previewAlt}" data-zoom-src="${tab.previewSrc}" data-zoom-alt="${tab.previewAlt}">
          </div>
        </div>
      `;
    }
    return `
      <div class="dl-preview-soon">
        <span class="ico">${iconSvg('monitor')}</span>
        <strong>Compilación Windows 10 / 11</strong>
        <span class="mute" style="font-size:.84rem">Misma experiencia que Linux. Próximamente en Releases.</span>
      </div>
    `;
  };

  const render = () => {
    const tab = DOWNLOAD_TABS.find((t) => t.id === activeId) || DOWNLOAD_TABS[0];

    root.innerHTML = `
      <div class="dl-pills-wrap">
        <div class="dl-pills" role="tablist" aria-label="Elegir dispositivo">
          ${DOWNLOAD_TABS.map((t) => `
            <button type="button" role="tab" aria-selected="${t.id === activeId}" class="dl-pill ${t.id === activeId ? 'on' : ''}" data-dl-tab="${t.id}">
              ${iconSvg(t.icon)}
              <span>${t.label}</span>
              <span class="dl-pill-sub">${t.short}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="dl-stage" role="tabpanel">
        <div class="dl-stage-main">
          <div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">
              <span class="badge"><i class="dot ${tab.statusTone === 'warn' ? 'warn' : ''}"></i>v${APP.version} · ${tab.status}</span>
              <a class="btn btn-g btn-sm" href="${tab.page}">Ver capturas de ${tab.label} ${iconSvg('arrow')}</a>
            </div>
            <h2>${tab.title}</h2>
            <p class="mute" style="margin-top:8px;max-width:56ch">${tab.desc}</p>
          </div>

          <div class="dl-links-stack">
            ${tab.files.map((f) => `
              <div class="dl-link-card ${f.primary ? 'primary' : ''}">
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
                      ? `<a class="btn ${f.primary ? 'btn-p' : 'btn-s'} btn-sm" href="${f.url}" rel="noopener noreferrer">${iconSvg('download')} Descargar</a>`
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
        </div>

        <aside class="dl-stage-aside">
          ${renderPreview(tab)}

          <div>
            <span class="eyebrow" style="margin-bottom:12px">Cómo instalar</span>
            <ol class="steps-list">
              ${tab.steps.map((s) => `<li>${s}</li>`).join('')}
            </ol>
          </div>
        </aside>
      </div>

      <div class="dl-quick-grid" aria-label="Accesos directos de descarga">
        ${DOWNLOAD_TABS.map((t) => {
          const isExternal = t.id === 'windows';
          return `
            <a class="dl-quick-card" href="${t.quickUrl}" ${isExternal ? 'target="_blank"' : ''} rel="noopener noreferrer">
              <span style="display:flex;align-items:center;gap:11px;min-width:0">
                <span class="ico">${iconSvg(t.icon)}</span>
                <span>
                  <strong>${t.label}</strong>
                  <small>${t.short}</small>
                </span>
              </span>
              ${iconSvg(isExternal ? 'external' : 'download')}
            </a>
          `;
        }).join('')}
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

function mountContactStudio(id) {
  const root = document.getElementById(id);
  if (!root) return;

  const topics = ['Sugerir mejora', 'Reportar un error', 'Android', 'Linux PC'];
  let activeTopic = topics[0];

  const render = (state = 'idle', mailHref = '', sender = '') => {
    const rightPane = (state === 'sent' || state === 'mailto')
      ? `
        <div style="display:grid;gap:14px;align-content:center;min-height:100%">
          <span class="ico">${iconSvg('check')}</span>
          <h3 style="font-size:1.35rem">${state === 'sent' ? 'Mensaje enviado' : 'Correo listo para enviar'}</h3>
          <p class="mute" style="font-size:.94rem">
            ${state === 'sent'
              ? `Gracias, ${sender}. Tu mensaje se envió directamente a ${APP.contactEmail}.`
              : `Se abrió tu aplicación de correo hacia ${APP.contactEmail}.`}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:6px">
            ${state === 'mailto' ? `<a class="btn btn-p btn-sm" href="${mailHref}">${iconSvg('mail')} Abrir correo</a>` : ''}
            <button type="button" class="btn btn-s btn-sm" id="ct-reset">Enviar otro mensaje</button>
          </div>
        </div>
      `
      : `
        <form id="ct-form" novalidate>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px">
            <h3 style="font-size:1.18rem">Envíanos un mensaje</h3>
            <span class="chip accent" id="ct-topic-chip">${activeTopic}</span>
          </div>
          <div class="grid-2" style="gap:12px">
            <div class="fld">
              <label for="ct-n">Nombre</label>
              <input id="ct-n" class="inp" placeholder="Tu nombre" autocomplete="name" required>
              <span class="err-txt" id="err-n"></span>
            </div>
            <div class="fld">
              <label for="ct-m">Correo electrónico</label>
              <input id="ct-m" type="email" class="inp" placeholder="tu@correo.com" autocomplete="email" required>
              <span class="err-txt" id="err-m"></span>
            </div>
          </div>
          <div class="fld">
            <label for="ct-t">Mensaje</label>
            <textarea id="ct-t" class="inp" rows="5" placeholder="Cuéntanos en qué dispositivo usas LexWave y cómo podemos ayudarte..." required></textarea>
            <span class="err-txt" id="err-t"></span>
          </div>
          <button type="submit" class="btn btn-p" style="width:100%" id="ct-sub">${iconSvg('send')} Enviar mensaje</button>
        </form>
      `;

    root.innerHTML = `
      <div class="ct-shell">
        <aside class="ct-side">
          <div style="display:grid;gap:16px">
            <div>
              <span class="eyebrow">Atención directa</span>
              <h2 style="font-size:1.5rem;margin-top:10px">Hablemos sin rodeos</h2>
              <p class="mute" style="margin-top:8px;font-size:.92rem">
                Cada mensaje llega directo al desarrollador. Elige un tema rápido o escribe libremente.
              </p>
            </div>

            <div>
              <span class="mono" style="font-size:.73rem;color:var(--fg-subtle);text-transform:uppercase;letter-spacing:.08em">Tema del mensaje</span>
              <div class="topic-group">
                ${topics.map((tp) => `
                  <button type="button" class="topic-btn ${tp === activeTopic ? 'on' : ''}" data-topic="${tp}">${tp}</button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="ct-channels">
            <div class="ct-channel">
              <a class="ct-channel-main" href="mailto:${APP.contactEmail}" style="text-decoration:none">
                <span class="ico">${iconSvg('mail')}</span>
                <span>
                  <strong>Correo directo</strong>
                  <span>${APP.contactEmail}</span>
                </span>
              </a>
              <button type="button" class="copy-btn" data-copy="${APP.contactEmail}">Copiar</button>
            </div>

            <a class="ct-channel" href="${APP.releasesUrl}" target="_blank" rel="noopener noreferrer">
              <span class="ct-channel-main">
                <span class="ico">${iconSvg('globe')}</span>
                <span>
                  <strong>GitHub Releases</strong>
                  <span>Versiones oficiales y notas</span>
                </span>
              </span>
              ${iconSvg('external')}
            </a>
          </div>
        </aside>

        <div class="ct-form-pane">
          ${rightPane}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.dataset.topic;
        root.querySelectorAll('[data-topic]').forEach((b) => b.classList.toggle('on', b.dataset.topic === activeTopic));
        const chip = root.querySelector('#ct-topic-chip');
        if (chip) chip.textContent = activeTopic;
      });
    });

    const resetBtn = root.querySelector('#ct-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => render('idle'));
      return;
    }

    const form = root.querySelector('#ct-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = form.querySelector('#ct-n').value.trim();
      const mail = form.querySelector('#ct-m').value.trim();
      const msg = form.querySelector('#ct-t').value.trim();
      form.querySelector('#err-n').textContent = name ? '' : 'Escribe tu nombre.';
      form.querySelector('#err-m').textContent = /^\S+@\S+\.\S+$/.test(mail) ? '' : 'Escribe un correo electrónico válido.';
      form.querySelector('#err-t').textContent = msg.length >= 5 ? '' : 'Escribe al menos 5 caracteres.';
      if (!name || !/^\S+@\S+\.\S+$/.test(mail) || msg.length < 5) return;

      const subj = `[LexWave · ${activeTopic}] Mensaje de ${name}`;
      const href = `mailto:${APP.contactEmail}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(`Tema: ${activeTopic}\nNombre: ${name}\nCorreo: ${mail}\n\n${msg}`)}`;
      const btn = form.querySelector('#ct-sub');
      btn.disabled = true;
      btn.textContent = 'Enviando...';

      if (location.protocol === 'http:' || location.protocol === 'https:') {
        try {
          const res = await fetch(`https://formsubmit.co/ajax/${APP.contactEmail}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ topic: activeTopic, name, email: mail, message: msg, _subject: subj, _replyto: mail, _captcha: 'false' })
          });
          if (res.ok) {
            render('sent', href, name);
            return;
          }
        } catch (_) {}
      }
      window.location.href = href;
      render('mailto', href, name);
    });
  };

  render('idle');
}
