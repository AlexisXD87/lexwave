/* Inicializacion general de vistas, animaciones, comparativa, descargas y contacto */
import { APP, PLATFORMS, FEATURES, METRICS, COMPARE_COLS, COMPARE_ROWS, ECOSYSTEM, CHANGELOG } from './data.js';
import { iconSvg } from './icons.js';
import { mountLayout } from './layout.js';
import { mountTabbedGallery, renderScreenshotGallery, observeReveals } from './screenshots.js';

export function initPage(pageId) {
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('anim');
  }
  mountLayout(pageId);
  setupScrollProgress();
  setupSpotlights();

  if (pageId === 'inicio') {
    mountMetrics('metrics-bar');
    mountEnvironmentCards('env-cards');
    mountFeatures('features-grid');
    mountTabbedGallery('tabbed-gallery');
    mountCompare('compare-table');
    mountEcosystem('ecosystem-grid');
    mountPlatformDownloads('home-downloads', 'android');
    mountContactForm('contact-form-wrap');
  } else if (['android', 'linux', 'windows'].includes(pageId)) {
    const galleryEl = document.getElementById('env-gallery');
    if (galleryEl) renderScreenshotGallery(galleryEl, pageId);
    const dlEl = document.getElementById('env-download');
    if (dlEl) mountPlatformDownloads('env-download', pageId === 'linux' ? 'arch' : pageId);
  } else if (pageId === 'descargas') {
    mountPlatformDownloads('all-downloads', 'android');
    mountChangelog('changelog-list');
  }

  setupCopyButtons();
  observeReveals(document);
}

function setupScrollProgress() {
  let raf = 0;
  const upd = () => {
    raf = 0;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    document.documentElement.style.setProperty('--p', (h > 0 ? window.scrollY / h : 0).toFixed(4));
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
  upd();
  window.addEventListener('scroll', on, { passive: true });
  window.addEventListener('resize', on);
}

function setupSpotlights() {
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.spot');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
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

function mountMetrics(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = METRICS.map((m) => `
    <div class="metric">
      <b>${m.to}${m.suf}</b>
      <span>${m.label}</span>
    </div>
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
      desc: 'Material 3 AMOLED 120 Hz, USB-C Bit-Perfect, Android Auto, Widgets 4x1/4x2 y Karaoke palabra por palabra.',
      cta: 'Explorar Android'
    },
    {
      title: 'Linux PC',
      href: 'linux.html',
      icon: 'terminal',
      badge: 'Disponible · Arch & x64',
      tone: 'ok',
      desc: 'Compose Desktop sobre Skia GPU + motor C++17 (libauraaudio), MPRIS2 D-Bus, CAVA FFT y paquetes nativos sin Electron.',
      cta: 'Explorar Linux PC'
    },
    {
      title: 'Windows PC',
      href: 'windows.html',
      icon: 'monitor',
      badge: 'Proximamente · x64',
      tone: 'warn',
      desc: 'Paridad 1:1 con Linux: audio nativo WASAPI, teclas multimedia SMTC, Discord RPC por Named Pipes e instalador x64.',
      cta: 'Explorar Windows PC'
    }
  ];

  el.innerHTML = envs.map((env) => `
    <a class="card spot env-card rv" href="${env.href}">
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

function mountFeatures(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = FEATURES.map((f) => `
    <article class="card spot rv">
      <span class="ico">${iconSvg(f.ic)}</span>
      <h3 style="font-size:1.25rem;margin-top:16px">${f.title}</h3>
      <p class="mute" style="margin-top:8px;font-size:.94rem">${f.desc}</p>
      <div class="chips" style="margin-top:14px">
        ${f.chips.map((c) => `<span class="chip">${c}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

function mountCompare(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const label = (v) => v === 'y' ? '<span class="st-y">Si</span>' : v === 'p' ? '<span class="st-p">Parcial</span>' : '<span class="st-n">No</span>';
  el.innerHTML = `
    <table class="cmp-tbl">
      <thead>
        <tr>
          <th>Funcion</th>
          ${COMPARE_COLS.map((c) => `<th>${c}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${COMPARE_ROWS.map((row) => `
          <tr>
            <td>${row[0]}</td>
            ${row.slice(1).map((cell) => `<td>${label(cell)}</td>`).join('')}
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function mountEcosystem(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = ECOSYSTEM.map((item) => `
    <article class="card spot rv" style="display:flex;flex-direction:column;gap:12px">
      <div class="env-top">
        <span class="ico">${iconSvg(item.icon)}</span>
        <span class="chip vi">${item.tag}</span>
      </div>
      <div>
        <h3 style="font-size:1.25rem">${item.name}</h3>
        <span class="mute" style="font-size:.82rem">${item.kind}</span>
      </div>
      <p class="mute" style="font-size:.92rem;flex:1">${item.desc}</p>
      <div class="chips">${item.chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>
      ${item.url ? `<a class="btn btn-s btn-sm" style="margin-top:6px" href="${item.url}" ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>Abrir ${item.name} ${iconSvg('arrow')}</a>` : ''}
    </article>
  `).join('');
}

function mountPlatformDownloads(id, initialPid = 'android') {
  const el = document.getElementById(id);
  if (!el) return;
  let pid = initialPid;

  const render = () => {
    const p = PLATFORMS.find((x) => x.id === pid) || PLATFORMS[0];
    el.innerHTML = `
      <div class="dl-box rv in">
        <div>
          <span class="badge"><i class="dot ${p.statusTone === 'warn' ? 'warn' : ''}"></i>Version ${APP.version} · ${p.label}</span>
          <h3 style="font-size:clamp(1.6rem,3vw,2.2rem);margin-top:14px">Descarga LexWave para ${p.label}</h3>
          <p class="mute" style="margin-top:6px">${p.summary}</p>
          <div class="ptabs" role="tablist" aria-label="Plataformas">
            ${PLATFORMS.map((item) => `
              <button type="button" role="tab" aria-selected="${item.id === pid}" class="ptab ${item.id === pid ? 'on' : ''}" data-dl-tab="${item.id}">
                ${item.label}
              </button>
            `).join('')}
          </div>
          <dl class="spec-dl">
            <div><dt>Estado</dt><dd>${p.status}</dd></div>
            <div><dt>Arquitectura</dt><dd>${p.arch}</dd></div>
            <div><dt>Tamano</dt><dd>${p.size}</dd></div>
            <div><dt>Requisitos</dt><dd>${p.req}</dd></div>
          </dl>
          ${p.cmd ? `<div class="cmd-box" style="margin-bottom:16px"><code>${p.cmd}</code><button type="button" class="copy-btn" data-copy="${p.cmd.replace(/"/g, '&quot;')}">Copiar comando</button></div>` : ''}
          ${p.sha256 ? `<p class="mute" style="font-family:var(--mono);font-size:.76rem;margin-bottom:16px;word-break:break-all">SHA-256: ${p.sha256}</p>` : ''}
          <div style="display:flex;flex-wrap:wrap;gap:12px">
            ${p.url
              ? `<a class="btn btn-p" href="${p.url}" rel="noopener noreferrer">${iconSvg('download')} Descargar ${p.label} (${p.size})</a>`
              : `<a class="btn btn-s" href="${APP.releasesUrl}" target="_blank" rel="noopener noreferrer">${iconSvg('globe')} Ver en GitHub Releases</a>`}
            ${p.altUrl ? `<a class="btn btn-s" href="${p.altUrl}" rel="noopener noreferrer">${p.altLabel}</a>` : ''}
            <a class="btn btn-s" href="descargas.html">Historial y SHA-256</a>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-dl-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pid = btn.dataset.dlTab;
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
    <article class="cl-item rv">
      <h4>LexWave v${item.v} — ${item.title}</h4>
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
          <h3 style="font-size:1.5rem;margin-top:14px">${state === 'sent' ? 'Mensaje enviado' : 'Correo listo para enviar'}</h3>
          <p class="mute" style="margin-top:8px">
            ${state === 'sent'
              ? `Gracias, ${sender}. Tu mensaje fue enviado directamente a ${APP.contactEmail}.`
              : `Se abrio tu aplicacion de correo hacia ${APP.contactEmail}.`}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px">
            ${state === 'mailto' ? `<a class="btn btn-p" href="${mailHref}">${iconSvg('mail')} Abrir correo</a>` : ''}
            <button type="button" class="btn btn-s" id="ct-reset">Enviar otro mensaje</button>
          </div>
        </div>
      `;
      el.querySelector('#ct-reset').addEventListener('click', () => renderForm('idle'));
      return;
    }

    el.innerHTML = `
      <form class="card" id="ct-form" novalidate>
        <div class="grid-2" style="gap:14px">
          <div class="fld">
            <label for="ct-n">Nombre</label>
            <input id="ct-n" class="inp" autocomplete="name" required>
            <span class="err-txt" id="err-n"></span>
          </div>
          <div class="fld">
            <label for="ct-m">Correo</label>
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
      form.querySelector('#err-m').textContent = /^\S+@\S+\.\S+$/.test(mail) ? '' : 'Escribe un correo valido.';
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
