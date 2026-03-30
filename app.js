// ============================================
// PLAN 20H — APP.JS
// State management, rendering, interactions
// ============================================

const STORAGE = {
  SESSIONS: 'plan20h_sessions_v3',
  TOPICS: 'plan20h_topics_v3',
  STEPS: 'plan20h_steps_v3',
  API_KEY: 'plan20h_apikey',
  OPEN: 'plan20h_open_v3'
};

// ---- STATE ----
let state = {
  completedSessions: [],
  completedTopics: {},    // { "s1_t0": true, ... }
  completedSteps: {},     // { "s1_step0": true, ... }
  openSessions: [],
  apiKey: ''
};

function loadState() {
  try {
    state.completedSessions = JSON.parse(localStorage.getItem(STORAGE.SESSIONS) || '[]');
    state.completedTopics   = JSON.parse(localStorage.getItem(STORAGE.TOPICS) || '{}');
    state.completedSteps    = JSON.parse(localStorage.getItem(STORAGE.STEPS) || '{}');
    state.openSessions      = JSON.parse(localStorage.getItem(STORAGE.OPEN) || '[]');
    state.apiKey            = localStorage.getItem(STORAGE.API_KEY) || '';
  } catch(e) {
    console.warn('State load error', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE.SESSIONS, JSON.stringify(state.completedSessions));
    localStorage.setItem(STORAGE.TOPICS,   JSON.stringify(state.completedTopics));
    localStorage.setItem(STORAGE.STEPS,    JSON.stringify(state.completedSteps));
    localStorage.setItem(STORAGE.OPEN,     JSON.stringify(state.openSessions));
  } catch(e) {}
}

// ---- SIDEBAR ----
function buildSidebar() {
  const nav = document.getElementById('sidebar-nav');
  let html = '';
  let lastPhase = null;

  SESSIONS.forEach(s => {
    if (s.phase && s.phase.label !== lastPhase) {
      lastPhase = s.phase.label;
      html += `<div class="nav-phase-label">${s.phase.label}</div>`;
    }
    const done = state.completedSessions.includes(s.id);
    const isOpen = state.openSessions.includes(s.id);
    const badgeClass = s.badge === 'code' ? 'badge-code' : 'badge-ai';
    const badgeText  = s.badge === 'code' ? 'Code' : 'AI';

    html += `
      <div class="nav-item ${done ? 'done' : ''} ${isOpen ? 'active' : ''}"
           id="nav-item-${s.id}"
           onclick="scrollToSession(${s.id})">
        <div class="nav-num">${done ? '✓' : s.id}</div>
        <div class="nav-title">${s.title}</div>
        <span class="nav-badge ${badgeClass}">${badgeText}</span>
      </div>`;
  });

  nav.innerHTML = html;
  updateProgressArc();
}

// ---- PROGRESS ARC ----
function updateProgressArc() {
  const count = state.completedSessions.length;
  document.getElementById('prog-count').textContent = `${count} / 10`;
  document.getElementById('prog-pct').textContent = `${count * 10}%`;

  const arc = document.getElementById('arc-fill');
  if (arc) {
    const R = 22;
    const C = 2 * Math.PI * R;
    const offset = C - (count / 10) * C;
    arc.style.strokeDasharray = C;
    arc.style.strokeDashoffset = offset;
  }
}

// ---- QUICK LINKS ----
function buildQuickLinks() {
  const grid = document.getElementById('quicklinks-grid');
  grid.innerHTML = QUICK_LINKS.map(l => `
    <a class="qlink" href="${l.url}" target="_blank" rel="noopener">
      <span class="qlink-icon">${l.icon}</span>
      <div class="qlink-body">
        <span class="qlink-name">${l.name}</span>
        <span class="qlink-desc">${l.desc}</span>
      </div>
    </a>`).join('');
}

// ---- SESSIONS ----
function buildSessions() {
  const container = document.getElementById('sessions-container');
  let html = '';
  let lastPhase = null;
  let phaseNum = 0;

  SESSIONS.forEach(s => {
    if (s.phase && s.phase.label !== lastPhase) {
      lastPhase = s.phase.label;
      phaseNum++;
      html += `
        <div class="phase-divider">
          <div class="phase-line"></div>
          <div class="phase-chip">
            <span class="phase-num">${s.phase.num}</span>
            ${s.phase.label} · ${s.phase.sessions}
          </div>
          <div class="phase-line"></div>
        </div>`;
    }

    html += buildSessionCard(s);
  });

  container.innerHTML = html;
}

function buildSessionCard(s) {
  const done = state.completedSessions.includes(s.id);
  const isOpen = state.openSessions.includes(s.id);
  const badgeClass = s.badge === 'code' ? 'badge-code' : 'badge-ai';
  const badgeText  = s.badge === 'code' ? 'Claude Code' : 'Claude.ai';

  // Count topic completions for this session
  const totalTopics = s.topics.length;
  const doneTopics  = s.topics.filter((_, i) => state.completedTopics[`s${s.id}_t${i}`]).length;
  const topicPct    = totalTopics > 0 ? Math.round((doneTopics / totalTopics) * 100) : 0;

  const topicsHtml = s.topics.map((t, i) => buildTopicCard(s.id, t, i)).join('');
  const resourcesHtml = buildResources(s.resources);
  const activityHtml  = buildActivity(s.id, s.activity, s.tip);

  return `
    <div class="session-card ${done ? 'done' : ''} ${isOpen ? 'is-open' : ''}"
         id="session-card-${s.id}">

      <div class="session-header" onclick="toggleSession(${s.id})">
        <div class="session-check ${done ? 'checked' : ''}"
             id="sess-check-${s.id}"
             onclick="event.stopPropagation(); toggleSessionDone(${s.id})"
             title="${done ? 'Marcar como pendiente' : 'Marcar como completada'}"></div>

        <div class="session-num" id="sess-num-${s.id}">${done ? '✓' : s.id}</div>

        <div class="session-meta">
          <div class="session-title">${s.title}</div>
          <div class="session-sub">${s.sub}</div>
        </div>

        <div class="session-right">
          ${topicPct > 0 && topicPct < 100 ? `<span class="session-duration" style="color:var(--gold)">${topicPct}% temas</span>` : ''}
          <span class="nav-badge ${badgeClass}">${badgeText}</span>
          <span class="session-duration">${s.duration}</span>
          <span class="session-chevron">▼</span>
        </div>
      </div>

      <div class="session-body">
        <div class="session-objective">${s.objetivo}</div>

        <div class="tabs-nav">
          <button class="tab-btn active" onclick="switchTab(${s.id}, 'topics', this)">
            Temas <span style="color:var(--t3);font-weight:400">(${doneTopics}/${totalTopics})</span>
          </button>
          <button class="tab-btn" onclick="switchTab(${s.id}, 'resources', this)">Recursos</button>
          <button class="tab-btn" onclick="switchTab(${s.id}, 'activity', this)">Práctica</button>
          <button class="tab-btn" onclick="switchTab(${s.id}, 'review', this)">Review IA</button>
        </div>

        <div class="tab-panels">
          <div class="tab-panel active" id="tab-${s.id}-topics">
            <div class="topics-list">${topicsHtml}</div>
          </div>
          <div class="tab-panel" id="tab-${s.id}-resources">
            ${resourcesHtml}
          </div>
          <div class="tab-panel" id="tab-${s.id}-activity">
            ${activityHtml}
          </div>
          <div class="tab-panel" id="tab-${s.id}-review">
            ${buildReview(s.id)}
          </div>
        </div>
      </div>
    </div>`;
}

function buildTopicCard(sid, t, i) {
  const key  = `s${sid}_t${i}`;
  const done = !!state.completedTopics[key];
  const isOpen = false; // start closed

  return `
    <div class="topic-card ${isOpen ? 't-open' : ''}" id="topic-card-${key}">
      <div class="topic-header" onclick="toggleTopic('${key}')">
        <div class="topic-check ${done ? 'checked' : ''}"
             id="topic-check-${key}"
             onclick="event.stopPropagation(); toggleTopicDone('${key}', ${sid})"
             title="${done ? 'Desmarcar' : 'Marcar como aprendido'}"></div>
        <div class="topic-dot"></div>
        <div class="topic-title-wrap">
          <div class="topic-title" style="${done ? 'text-decoration:line-through;color:var(--t3)' : ''}">${t.title}</div>
        </div>
        <span class="topic-chevron">▼</span>
      </div>
      <div class="topic-body">
        ${t.body}
      </div>
    </div>`;
}

function buildResources(resourceGroups) {
  if (!resourceGroups || !resourceGroups.length) return '<p style="color:var(--t2);font-size:13px">No hay recursos para esta sesión.</p>';

  return resourceGroups.map(group => `
    <div class="resource-category">${group.category}</div>
    <div class="resources-list">
      ${group.items.map(r => `
        <a class="resource-item" href="${r.url}" target="_blank" rel="noopener">
          <span class="resource-icon">${r.icon}</span>
          <span class="resource-body">
            <span class="resource-name">${r.name}</span>
            <span class="resource-desc">${r.desc}</span>
          </span>
          <span class="resource-meta">
            <span class="resource-time">${r.time}</span>
            <span class="resource-arrow">↗</span>
          </span>
        </a>`).join('')}
    </div>`).join('');
}

function buildActivity(sid, activity, tip) {
  const stepsHtml = activity.steps.map((step, i) => {
    const key  = `s${sid}_step${i}`;
    const done = !!state.completedSteps[key];
    return `
      <div class="step-item ${done ? 'step-done' : ''}" id="step-item-${key}">
        <div class="step-num" id="step-num-${key}"
             onclick="toggleStep('${key}')"
             title="${done ? 'Desmarcar' : 'Marcar como hecho'}">${done ? '✓' : i + 1}</div>
        <div class="step-content">${step}</div>
      </div>`;
  }).join('');

  const doneSteps  = activity.steps.filter((_, i) => state.completedSteps[`s${sid}_step${i}`]).length;
  const totalSteps = activity.steps.length;

  return `
    <div class="activity-wrapper">
      <div class="activity-intro">
        ${activity.intro}
        <div style="margin-top:8px;font-size:11px;color:var(--t3)">
          Hacé clic en el número de cada paso para marcarlo como completado · ${doneSteps}/${totalSteps} pasos
        </div>
      </div>
      <div class="steps-list">${stepsHtml}</div>
      <div class="tip-card">
        <span class="tip-icon">💡</span>
        <div class="tip-text">${tip}</div>
      </div>
    </div>`;
}

function buildReview(sid) {
  return `
    <div class="review-wrapper">
      <div class="review-intro">
        Generá <strong>5 preguntas de repaso personalizadas</strong> para esta sesión usando IA.
        Las preguntas son generadas por Claude en tiempo real basándose en los temas específicos que cubrió esta sesión.<br><br>
        Necesitás una <strong>API key de Anthropic</strong> (gratuita en
        <a href="https://console.anthropic.com" target="_blank">console.anthropic.com</a>).
        Ingresala en el panel lateral izquierdo.
      </div>
      <button class="review-generate-btn" id="rev-btn-${sid}" onclick="generateReview(${sid})">
        <span class="review-sparkle">✦</span> Generar preguntas de repaso con IA
      </button>
      <div class="review-output" id="rev-out-${sid}"></div>
    </div>`;
}

// ---- INTERACTIONS ----
function toggleSession(id) {
  const card = document.getElementById(`session-card-${id}`);
  const isNowOpen = !card.classList.contains('is-open');

  card.classList.toggle('is-open', isNowOpen);

  if (isNowOpen) {
    if (!state.openSessions.includes(id)) state.openSessions.push(id);
  } else {
    state.openSessions = state.openSessions.filter(x => x !== id);
  }

  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  if (isNowOpen) {
    const navItem = document.getElementById(`nav-item-${id}`);
    if (navItem) navItem.classList.add('active');
  }

  saveState();
}

function scrollToSession(id) {
  const el = document.getElementById(`session-card-${id}`);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (!el.classList.contains('is-open')) toggleSession(id);
}

function switchTab(sid, tabName, btn) {
  // Deactivate all tabs in this session
  const card = document.getElementById(`session-card-${sid}`);
  card.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  card.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

  // Activate selected
  btn.classList.add('active');
  const panel = document.getElementById(`tab-${sid}-${tabName}`);
  if (panel) panel.classList.add('active');
}

function toggleTopic(key) {
  const card = document.getElementById(`topic-card-${key}`);
  card.classList.toggle('t-open');
}

function toggleTopicDone(key, sid) {
  if (state.completedTopics[key]) {
    delete state.completedTopics[key];
  } else {
    state.completedTopics[key] = true;
  }
  saveState();

  // Re-render only the check and title
  const check = document.getElementById(`topic-check-${key}`);
  const titleEl = check?.closest('.topic-card')?.querySelector('.topic-title');
  const done = !!state.completedTopics[key];

  if (check) check.classList.toggle('checked', done);
  if (titleEl) {
    titleEl.style.textDecoration = done ? 'line-through' : '';
    titleEl.style.color = done ? 'var(--t3)' : '';
  }

  // Update tab counter
  updateTopicCounter(sid);
}

function updateTopicCounter(sid) {
  const s = SESSIONS.find(x => x.id === sid);
  if (!s) return;
  const total = s.topics.length;
  const done  = s.topics.filter((_, i) => state.completedTopics[`s${sid}_t${i}`]).length;
  const btn = document.querySelector(`#session-card-${sid} .tabs-nav .tab-btn:first-child`);
  if (btn) btn.innerHTML = `Temas <span style="color:var(--t3);font-weight:400">(${done}/${total})</span>`;

  // Update percentage indicator in header
  const pctEl = document.querySelector(`#session-card-${sid} .session-right .session-duration:first-child`);
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  if (pctEl && pctEl.style.color === 'var(--gold)') {
    if (pct === 0 || pct === 100) pctEl.style.display = 'none';
    else { pctEl.style.display = ''; pctEl.textContent = `${pct}% temas`; }
  }
}

function toggleStep(key) {
  if (state.completedSteps[key]) {
    delete state.completedSteps[key];
  } else {
    state.completedSteps[key] = true;
  }
  saveState();

  const item = document.getElementById(`step-item-${key}`);
  const num  = document.getElementById(`step-num-${key}`);
  const done = !!state.completedSteps[key];
  const i    = parseInt(key.split('step')[1]);

  if (item) item.classList.toggle('step-done', done);
  if (num)  num.textContent = done ? '✓' : i + 1;
}

function toggleSessionDone(id) {
  const done = !state.completedSessions.includes(id);
  if (done) {
    if (!state.completedSessions.includes(id)) state.completedSessions.push(id);
  } else {
    state.completedSessions = state.completedSessions.filter(x => x !== id);
  }
  saveState();

  const card  = document.getElementById(`session-card-${id}`);
  const check = document.getElementById(`sess-check-${id}`);
  const num   = document.getElementById(`sess-num-${id}`);
  const navItem = document.getElementById(`nav-item-${id}`);
  const navNum  = navItem?.querySelector('.nav-num');

  card?.classList.toggle('done', done);
  check?.classList.toggle('checked', done);
  if (num) num.textContent = done ? '✓' : id;
  navItem?.classList.toggle('done', done);
  if (navNum) navNum.textContent = done ? '✓' : id;

  updateProgressArc();
}

// ---- AI REVIEW ----
async function generateReview(sid) {
  const apiKey = document.getElementById('apikey-input').value.trim();
  const btn    = document.getElementById(`rev-btn-${sid}`);
  const out    = document.getElementById(`rev-out-${sid}`);
  const session = SESSIONS.find(s => s.id === sid);

  if (!apiKey) {
    out.textContent = '⚠️  Ingresá tu API key de Anthropic en el panel lateral izquierdo para usar el review con IA.\n\nObtené tu key gratis en: console.anthropic.com';
    out.classList.add('visible');
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Generando preguntas con Claude...';
  out.classList.remove('visible');

  const prompt = `Sos un instructor experto en herramientas de IA para profesionales no técnicos. Generá exactamente 5 preguntas de repaso prácticas y específicas para verificar comprensión real de los temas.

REQUISITOS PARA LAS PREGUNTAS:
- Específicas, no genéricas
- Aplicables a situaciones reales de trabajo
- NO preguntas de sí/no
- Que requieran reflexión y aplicación práctica
- Variadas: cubrir distintos aspectos de los temas
- En español argentino informal

TEMAS DE LA SESIÓN:
${session.reviewContext}

FORMATO DE RESPUESTA:
Solo las 5 preguntas numeradas. Sin introducción, sin conclusión, sin explicaciones adicionales. Una pregunta por línea, numeradas del 1 al 5.`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 800,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error?.message || `HTTP ${res.status}`);
    }

    const data = await res.json();
    const text = (data.content || []).map(b => b.text || '').join('\n').trim();
    out.textContent = text || 'No se pudo generar el repaso.';
    out.classList.add('visible');
    btn.innerHTML = '<span class="review-sparkle">✦</span> Regenerar preguntas';
    btn.disabled = false;

  } catch(e) {
    out.textContent = `Error: ${e.message}\n\nVerificá que:\n• Tu API key sea válida\n• Tengas créditos en console.anthropic.com\n• Estés conectado a internet`;
    out.classList.add('visible');
    btn.innerHTML = '<span class="review-sparkle">✦</span> Reintentar';
    btn.disabled = false;
  }
}

// ---- API KEY ----
function initApiKey() {
  const input = document.getElementById('apikey-input');
  input.value = state.apiKey;
  input.addEventListener('input', () => {
    state.apiKey = input.value.trim();
    try { localStorage.setItem(STORAGE.API_KEY, state.apiKey); } catch(e) {}
  });
}

// ---- HERO STATS ----
function updateHeroStats() {
  const totalTopics = SESSIONS.reduce((sum, s) => sum + s.topics.length, 0);
  const totalSteps  = SESSIONS.reduce((sum, s) => sum + s.activity.steps.length, 0);
  const totalLinks  = SESSIONS.reduce((sum, s) =>
    sum + (s.resources || []).reduce((r, g) => r + g.items.length, 0), 0) + QUICK_LINKS.length;

  document.getElementById('stat-sessions').textContent = '10';
  document.getElementById('stat-topics').textContent   = totalTopics;
  document.getElementById('stat-steps').textContent    = totalSteps;
  document.getElementById('stat-links').textContent    = totalLinks;
}

// ---- RESTORE OPEN STATE ----
function restoreOpenSessions() {
  state.openSessions.forEach(id => {
    const card = document.getElementById(`session-card-${id}`);
    if (card) {
      card.classList.add('is-open');
      const navItem = document.getElementById(`nav-item-${id}`);
      if (navItem) navItem.classList.add('active');
    }
  });
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  buildSidebar();
  buildQuickLinks();
  buildSessions();
  updateProgressArc();
  updateHeroStats();
  restoreOpenSessions();
  initApiKey();
});
