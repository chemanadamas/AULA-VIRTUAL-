// Estado y renderizado de la interfaz — todo en cliente, sin backend/API todavía.

const state = {
  screen: 'catalog',      // catalog | detail | checkout | login | register
  filter: 'Todos',
  query: '',
  courseId: 'anatomia',
  method: 'tarjeta',       // tarjeta | yape | transfer
  paid: false,
  user: null,              // { name }
  email: '',
  regName: '',
  enrolled: [],
  pending: null
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function priceLabel(price) {
  return price === 0 ? 'Gratis' : CURRENCY + price;
}

function enrich(c) {
  const free = c.price === 0;
  const directCheckout = !free && c.requireAccount === false;
  const kind = free ? 'free' : directCheckout ? 'directo' : 'certificado';
  const badgeByKind = {
    free: { label: 'Gratis', bg: '#0f5b56', color: '#faf8f5' },
    directo: { label: 'Pago directo', bg: '#eef4fa', color: '#2f6fae' },
    certificado: { label: 'Con certificado', bg: '#f5f3ee', color: '#a8542e' }
  }[kind];
  const priceNoteByKind = {
    free: 'Acceso libre para estudiantes de medicina',
    directo: 'Pago único · acceso inmediato, sin crear cuenta',
    certificado: 'Pago único · incluye corrección del docente'
  }[kind];
  const ctaByKind = {
    free: state.enrolled.indexOf(c.id) >= 0 ? 'Continuar el curso' : 'Inscribirme gratis',
    directo: 'Ir a pagar ahora',
    certificado: 'Inscribirme y pagar'
  }[kind];
  return Object.assign({}, c, {
    isFree: free,
    kind,
    badge: badgeByKind.label,
    badgeBg: badgeByKind.bg,
    badgeColor: badgeByKind.color,
    priceLabel: priceLabel(c.price),
    priceNote: priceNoteByKind,
    meta: c.hours + ' · ' + c.lessons,
    cta: ctaByKind
  });
}

function getCourse(id) {
  return DATA.filter(c => c.id === id)[0] || DATA[0];
}

function iconTile(iconKey, caption, opts) {
  opts = opts || {};
  const cls = 'icon-tile' + (opts.large ? ' icon-tile-lg' : '') + (opts.dark ? ' icon-tile-dark' : '');
  return `
    <div class="${cls}">
      <div class="icon-badge">${iconSvg(iconKey, opts.size || 26)}</div>
      ${caption ? `<span class="icon-caption">${esc(caption)}</span>` : ''}
    </div>`;
}

function go(screen) {
  state.screen = screen;
  window.scrollTo({ top: 0 });
  render();
}

function goCatalog() { go('catalog'); }
function goLogin() { go('login'); }
function goRegister() { go('register'); }
function backToDetail() { go('detail'); }

function scrollCourses() {
  const el = document.getElementById('cursos');
  if (el) window.scrollTo({ top: el.offsetTop - 90, behavior: 'smooth' });
}

function openCourse(id) {
  state.courseId = id;
  state.paid = false;
  go('detail');
}

function setFilter(f) { state.filter = f; render(); }

function onQuery(v) { state.query = v; render(true); }

function setMethod(m) { state.method = m; render(); }

function enrollCourse(id) {
  const c = getCourse(id);
  if (c.price === 0) {
    if (state.enrolled.indexOf(c.id) < 0) state.enrolled.push(c.id);
    state.courseId = c.id;
    render();
    return;
  }
  const skipAccount = c.requireAccount === false;
  if (!state.user && !skipAccount) {
    state.pending = c.id;
    go('login');
    return;
  }
  state.courseId = c.id;
  state.paid = false;
  go('checkout');
}

function onEmail(v) { state.email = v; }
function onRegName(v) { state.regName = v; }

function submitAuth() {
  const base = state.regName || (state.email ? state.email.split('@')[0] : 'Estudiante');
  const name = base.charAt(0).toUpperCase() + base.slice(1);
  const pending = state.pending;
  state.user = { name };
  state.pending = null;
  state.courseId = pending || state.courseId;
  state.screen = pending ? 'checkout' : 'catalog';
  window.scrollTo({ top: 0 });
  render();
}

function pay() {
  state.paid = true;
  if (state.enrolled.indexOf(state.courseId) < 0) state.enrolled.push(state.courseId);
  window.scrollTo({ top: 0 });
  render();
}

// ---------------------------------------------------------------
// Render
// ---------------------------------------------------------------

function render(preserveSearchFocus) {
  const appPage = document.getElementById('app-page');
  const authPage = document.getElementById('auth-page');
  const showApp = ['catalog', 'detail', 'checkout'].indexOf(state.screen) >= 0;

  appPage.classList.toggle('hidden', !showApp);
  authPage.classList.toggle('hidden', showApp);

  renderAuthZone();

  if (showApp) {
    const content = document.getElementById('screen-content');
    if (state.screen === 'catalog') content.innerHTML = renderCatalog();
    else if (state.screen === 'detail') content.innerHTML = renderDetail();
    else if (state.screen === 'checkout') content.innerHTML = renderCheckout();

    const search = document.getElementById('search-input');
    if (search) {
      search.value = state.query;
      if (preserveSearchFocus) {
        search.focus();
        const v = search.value;
        search.value = '';
        search.value = v;
      }
    }
  } else {
    document.getElementById('auth-form-wrap').innerHTML = renderAuthForm();
  }
}

function renderAuthZone() {
  const zone = document.getElementById('auth-zone');
  if (state.user) {
    const initial = state.user.name.charAt(0).toUpperCase();
    zone.innerHTML = `
      <div class="user-zone">
        <div class="user-info">
          <div class="name">${esc(state.user.name)}</div>
          <div class="role">ESTUDIANTE</div>
        </div>
        <div class="user-avatar">${esc(initial)}</div>
      </div>`;
  } else {
    zone.innerHTML = `
      <button class="btn-outline" onclick="goLogin()">Iniciar sesión</button>
      <button class="btn-primary" onclick="goRegister()">Crear cuenta</button>`;
  }
}

function renderCatalog() {
  const q = state.query.trim().toLowerCase();
  const list = DATA.filter(c => {
    const okQ = !q || (c.title + ' ' + c.area + ' ' + c.summary).toLowerCase().indexOf(q) >= 0;
    const okF = state.filter === 'Todos'
      || (state.filter === 'Gratis' && c.price === 0)
      || (state.filter === 'Con certificado' && c.price > 0 && c.requireAccount !== false)
      || (state.filter === 'Sin cuenta' && c.requireAccount === false)
      || (state.filter === 'Cirugía' && (c.area === 'Cirugía' || c.area === 'Emergencia'));
    return okQ && okF;
  });
  const resultLabel = list.length + ' cursos · 3 gratuitos, 3 con certificado tutorizado, 1 de pago directo sin cuenta';

  const filtersHtml = FILTER_NAMES.map(f => {
    const active = state.filter === f;
    return `<button class="filter-btn${active ? ' active' : ''}" onclick="setFilter('${esc(f)}')">${esc(f)}</button>`;
  }).join('');

  const cardsHtml = list.map(raw => {
    const c = enrich(raw);
    return `
      <article class="course-card" onclick="openCourse('${esc(c.id)}')">
        <div class="course-thumb thumb-pattern">
          ${iconTile(raw.icon, raw.thumb)}
          <span class="course-badge" style="background:${c.badgeBg};color:${c.badgeColor}">${esc(c.badge)}</span>
        </div>
        <div class="course-body">
          <div class="course-area">${esc(c.area)}</div>
          <h3 class="course-title">${esc(c.title)}</h3>
          <p class="course-summary">${esc(c.summary)}</p>
          <div class="course-footer">
            <span class="course-meta">${esc(c.meta)}</span>
            <span class="course-price">${esc(c.priceLabel)}</span>
          </div>
        </div>
      </article>`;
  }).join('');

  return `
    <div>
      <section class="hero">
        <div class="hero-inner">
          <div>
            <div class="hero-eyebrow">Aula abierta · promoción 2026</div>
            <h1>Medicina general enseñada como se practica: al lado del paciente.</h1>
            <p>Clases dictadas por el Dr. Goyzueta, médico cirujano. La base clínica es gratuita y siempre lo será; los cursos con evaluación tutorizada y certificado tienen un costo que sostiene el aula.</p>
            <div class="hero-actions">
              <button class="btn-hero-primary" onclick="goRegister()">Crear cuenta gratis</button>
              <button class="btn-hero-ghost" onclick="scrollCourses()">Ver los 7 cursos</button>
            </div>
          </div>
          <div class="hero-stats">
            <div class="hero-stats-title">El aula en cifras</div>
            <div class="hero-stats-list">
              <div class="hero-stat-row"><span>Estudiantes inscritos</span><span>2 480</span></div>
              <div class="hero-stat-row"><span>Cursos gratuitos</span><span>3 de 7</span></div>
              <div class="hero-stat-row"><span>Horas de clase grabada</span><span>74 h</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="cursos" class="catalog-section">
        <div class="catalog-head">
          <div>
            <h2>Catálogo de cursos</h2>
            <p>${esc(resultLabel)}</p>
          </div>
          <div class="filters">${filtersHtml}</div>
        </div>
        <div class="courses-grid">${cardsHtml}</div>
      </section>

      <section class="docente-section">
        <div class="docente-card">
          <div class="docente-photo thumb-pattern">${iconTile('person', 'Foto del docente', { large: true, size: 36 })}</div>
          <div>
            <div class="docente-eyebrow">Quién enseña</div>
            <h2>Dr. Goyzueta · Médico cirujano</h2>
            <p>Docente universitario de medicina general. Cada curso sigue el mismo método: razonamiento clínico primero, protocolo después. Las clases se graban en formato corto para revisarlas antes de la guardia, y las sesiones de preguntas son en vivo cada quince días.</p>
          </div>
        </div>
      </section>
    </div>`;
}

function renderDetail() {
  const raw = getCourse(state.courseId);
  const c = enrich(raw);
  const enrolledInCourse = state.enrolled.indexOf(raw.id) >= 0;

  const modulesHtml = MODULES.map((t, i) => {
    const n = String(i + 1).padStart(2, '0');
    const dur = (18 + i * 7) + ' min';
    return `
      <div class="module-row">
        <span class="module-n">${n}</span>
        <span class="module-title">${esc(t)}</span>
        <span class="module-dur">${dur}</span>
      </div>`;
  }).join('');

  return `
    <div class="detail-wrap">
      <div class="back-link" onclick="goCatalog()">← Volver al catálogo</div>
      <div class="detail-grid">
        <div>
          <div class="detail-eyebrow">${esc(raw.area)} · ${esc(raw.level)}</div>
          <h1 class="detail-title">${esc(raw.title)}</h1>
          <p class="detail-long">${esc(raw.long)}</p>
          <div class="detail-video thumb-pattern">${iconTile('play', raw.thumb + ' · video de presentación', { large: true, size: 34 })}</div>
          <h2>Temario</h2>
          <div class="modules-list">${modulesHtml}</div>
        </div>

        <aside class="detail-aside">
          <div class="aside-price">${esc(c.priceLabel)}</div>
          <div class="aside-note">${esc(c.priceNote)}</div>
          <button class="btn-enroll" onclick="enrollCourse('${esc(raw.id)}')">${esc(c.cta)}</button>
          ${enrolledInCourse ? '<div class="enrolled-banner">Ya estás inscrito. La clase 1 queda disponible en tu panel.</div>' : ''}
          <div class="aside-access">Acceso de por vida · sin renovación</div>
          <div class="aside-facts">
            <div class="aside-fact"><span>Duración</span><span>${esc(raw.hours)}</span></div>
            <div class="aside-fact"><span>Clases</span><span>${esc(raw.lessons)}</span></div>
            <div class="aside-fact"><span>Certificado</span><span>${esc(raw.cert)}</span></div>
            <div class="aside-fact"><span>Nivel</span><span>${esc(raw.level)}</span></div>
          </div>
        </aside>
      </div>
    </div>`;
}

function renderCheckout() {
  if (state.paid) return renderCheckoutConfirmed();

  const raw = getCourse(state.courseId);
  const c = enrich(raw);

  const methodsHtml = PAYMENT_METHODS.map(m => {
    const active = state.method === m.key;
    return `
      <button class="method-btn${active ? ' active' : ''}" onclick="setMethod('${m.key}')">
        <div class="method-label">${esc(m.label)}</div>
        <div class="method-note">${esc(m.note)}</div>
      </button>`;
  }).join('');

  let methodPanel = '';
  if (state.method === 'tarjeta') {
    methodPanel = `
      <div class="form-grid">
        <div class="field">
          <label>Número de tarjeta</label>
          <input placeholder="4242 4242 4242 4242" />
        </div>
        <div class="form-row-2">
          <div class="field"><label>Vencimiento</label><input placeholder="MM / AA" /></div>
          <div class="field"><label>CVV</label><input placeholder="123" /></div>
        </div>
        <div class="field">
          <label>Nombre del titular</label>
          <input placeholder="Como aparece en la tarjeta" />
        </div>
        <div class="form-row-2">
          <div class="field"><label>DNI</label><input placeholder="00000000" /></div>
          <div class="field"><label>Correo para el comprobante</label><input placeholder="tu@correo.com" /></div>
        </div>
      </div>`;
  } else if (state.method === 'yape') {
    methodPanel = `
      <div class="yape-grid">
        <div class="yape-qr thumb-pattern">${iconTile('qr', 'QR de pago')}</div>
        <div>
          <p class="yape-text">Escanea el QR desde Yape o Plin y sube la captura de la operación. La inscripción se activa en menos de una hora hábil.</p>
          <div class="yape-account">987 654 321 · Aula Dr. Goyzueta</div>
          <div class="yape-drop">Arrastra o elige la captura del pago</div>
        </div>
      </div>`;
  } else {
    methodPanel = `
      <div>
        <p class="transfer-text">Transfiere el monto exacto y registra el número de operación. Verificamos y activamos tu acceso el mismo día.</p>
        <div class="transfer-table">
          <div class="transfer-row"><span>Banco</span><span>BCP · Cuenta corriente soles</span></div>
          <div class="transfer-row"><span>Cuenta</span><span class="mono">193-2547896-0-88</span></div>
          <div class="transfer-row"><span>CCI</span><span class="mono">002-193-002547896088-14</span></div>
        </div>
        <div class="field"><label>Número de operación</label><input placeholder="Ej. 00458213" /></div>
      </div>`;
  }

  return `
    <div class="checkout-wrap">
      <div class="back-link" onclick="backToDetail()">← Volver al curso</div>
      <h1 class="checkout-title">Finalizar inscripción</h1>
      <div class="checkout-grid">
        <div class="pay-panel">
          <div class="pay-eyebrow">Método de pago</div>
          <div class="method-grid">${methodsHtml}</div>
          ${methodPanel}
        </div>

        <aside class="summary-aside">
          <div class="pay-eyebrow">Resumen</div>
          <div class="summary-title-course">${esc(raw.title)}</div>
          <div class="summary-meta">${esc(raw.hours)} · ${esc(raw.lessons)}</div>
          <div class="summary-lines">
            <div class="summary-line"><span>Curso</span><span>${esc(c.priceLabel)}</span></div>
            <div class="summary-line"><span>${esc(raw.cert)}</span><span>Incluido</span></div>
            <div class="summary-total"><span>Total</span><span>${esc(c.priceLabel)}</span></div>
          </div>
          <button class="btn-pay" onclick="pay()">Pagar ${esc(c.priceLabel)}</button>
          <div class="summary-protect">Pago protegido. Devolución completa dentro de los primeros 7 días.</div>
        </aside>
      </div>
    </div>`;
}

function renderCheckoutConfirmed() {
  const raw = getCourse(state.courseId);
  return `
    <div class="checkout-wrap">
      <div class="confirm-card">
        <div class="confirm-check"><div class="confirm-check-mark"></div></div>
        <h1>Inscripción confirmada</h1>
        <p>Ya tienes acceso a <strong style="font-weight:600;color:#16211f">${esc(raw.title)}</strong>. Te enviamos el comprobante y el enlace de la primera clase a tu correo.</p>
        <div class="confirm-actions">
          <button class="btn-confirm-primary" onclick="backToDetail()">Empezar la clase 1</button>
          <button class="btn-confirm-ghost" onclick="goCatalog()">Ver más cursos</button>
        </div>
      </div>
    </div>`;
}

function renderAuthForm() {
  if (state.screen === 'register') {
    return `
      <div class="auth-form">
        <h1>Crear cuenta</h1>
        <p>Gratis. Te da acceso inmediato a los tres cursos base.</p>
        <div class="auth-fields">
          <div class="form-row-2">
            <div class="field">
              <label>Nombres</label>
              <input type="text" placeholder="María" value="${esc(state.regName)}" oninput="onRegName(this.value)" />
            </div>
            <div class="field"><label>Apellidos</label><input type="text" placeholder="Rojas" /></div>
          </div>
          <div class="field">
            <label>Correo</label>
            <input type="email" placeholder="tu@correo.com" value="${esc(state.email)}" oninput="onEmail(this.value)" />
          </div>
          <div class="field"><label>Universidad y ciclo</label><input type="text" placeholder="Ej. UNMSM · 5.º ciclo" /></div>
          <div class="field"><label>Contraseña</label><input type="password" placeholder="Mínimo 8 caracteres" /></div>
          <label class="auth-terms"><input type="checkbox" />Acepto los términos del aula y el uso académico del material.</label>
          <button class="btn-auth-primary" onclick="submitAuth()">Crear mi cuenta</button>
          <div class="auth-switch">¿Ya tienes cuenta? <span onclick="goLogin()">Iniciar sesión</span></div>
        </div>
      </div>`;
  }

  return `
    <div class="auth-form">
      <h1>Iniciar sesión</h1>
      <p>Entra para retomar tus clases y descargar tus certificados.</p>
      <div class="auth-fields">
        <div class="field">
          <label>Correo</label>
          <input type="email" placeholder="tu@correo.com" value="${esc(state.email)}" oninput="onEmail(this.value)" />
        </div>
        <div class="field"><label>Contraseña</label><input type="password" placeholder="••••••••" /></div>
        <div class="auth-row-between">
          <label class="auth-remember"><input type="checkbox" />Mantener sesión</label>
          <a href="#cursos">Olvidé mi contraseña</a>
        </div>
        <button class="btn-auth-primary" onclick="submitAuth()">Entrar al aula</button>
        <div class="auth-divider"><span class="line"></span>o<span class="line"></span></div>
        <button class="btn-auth-secondary" onclick="submitAuth()">Continuar con correo institucional</button>
        <div class="auth-switch">¿No tienes cuenta? <span onclick="goRegister()">Crear cuenta gratis</span></div>
      </div>
    </div>`;
}

render();
