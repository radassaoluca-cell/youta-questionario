// ===== QUESTIONARIO YOU.TA — LOGICA NAVIGAZIONE =====
// Step 0  = Dati Azienda
// Step 1  = DIM1 intro + importanza
// Step 2  = DIM1 Q1   (domanda diagnostica 1)
// Step 3  = DIM1 Q2
// Step 4  = DIM1 Q3
// Step 5  = DIM1 Q4
// Step 6  = DIM2 intro + importanza
// ...
// Step 40 = DIM8 Q4
// Totale  = 41 step (0–40)

const APPS_SCRIPT_URL = 'INSERISCI_QUI_URL_APPS_SCRIPT';
let currentStep = 0;
const TOTAL_STEPS = 42; // 1 (azienda) + 8×5 + 1 (pagina invio)

// ===== METADATI VISIVI PER DIMENSIONE =====
const DIM_META = {
  DIM1: { color: '#FF7600', rgb: '255,118,0',   light: 'rgba(255,118,0,0.08)',   icona: 'assets/loghi/logo1.png', immagine: 'assets/dim/dim1.png' },
  DIM2: { color: '#7C3AED', rgb: '124,58,237',  light: 'rgba(124,58,237,0.08)',  icona: 'assets/loghi/logo2.png', immagine: 'assets/dim/dim2.png' },
  DIM3: { color: '#059669', rgb: '5,150,105',   light: 'rgba(5,150,105,0.08)',   icona: 'assets/loghi/logo3.png', immagine: 'assets/dim/dim3.png' },
  DIM4: { color: '#D97706', rgb: '217,119,6',   light: 'rgba(217,119,6,0.08)',   icona: 'assets/loghi/logo4.png', immagine: 'assets/dim/dim4.png' },
  DIM5: { color: '#2563EB', rgb: '37,99,235',   light: 'rgba(37,99,235,0.08)',   icona: 'assets/loghi/logo5.png', immagine: 'assets/dim/dim5.png' },
  DIM6: { color: '#DC2626', rgb: '220,38,38',   light: 'rgba(220,38,38,0.08)',   icona: 'assets/loghi/logo6.png', immagine: 'assets/dim/dim6.png' },
  DIM7: { color: '#0891B2', rgb: '8,145,178',   light: 'rgba(8,145,178,0.08)',   icona: 'assets/loghi/logo7.png', immagine: 'assets/dim/dim7.png' },
  DIM8: { color: '#DB2777', rgb: '219,39,119',  light: 'rgba(219,39,119,0.08)',  icona: 'assets/loghi/logo8.png', immagine: 'assets/dim/dim8.png' },
};

// ===== HELPER: decodifica lo step corrente =====
function getStepInfo(step) {
  if (step === 0)  return { type: 'company' };
  if (step === 41) return { type: 'final' };
  const idx      = step - 1;               // 0..39
  const dimIndex = Math.floor(idx / 5);    // 0..7
  const qIndex   = idx % 5;               // 0=intro+imp, 1-4=Q1-Q4
  const dim = DIMENSIONS[dimIndex];
  return {
    type:     qIndex === 0 ? 'dim-intro' : 'dim-question',
    dimIndex, // 0..7
    qIndex,   // 0..4
    dim,
    meta:     DIM_META[dim.id]
  };
}

// ===== STATO (localStorage) =====
function saveState() {
  try {
    // MERGE con le risposte già salvate: non sovrascrivere le risposte degli step precedenti
    const prev = loadState();
    const prevAnswers = (prev && prev.answers) ? prev.answers : {};
    localStorage.setItem('youta_q', JSON.stringify({
      currentStep,
      answers: { ...prevAnswers, ...getAnswersFromDOM() },
      company: getCompanyFromDOM()
    }));
  } catch(e) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem('youta_q');
    return raw ? JSON.parse(raw) : null;
  } catch(e) { return null; }
}

function clearState() {
  try { localStorage.removeItem('youta_q'); } catch(e) {}
}

function getAnswersFromDOM() {
  const answers = {};
  document.querySelectorAll('input[type="radio"]:checked').forEach(r => {
    answers[r.name] = r.value;
  });
  return answers;
}

function getCompanyFromDOM() {
  const c = {};
  ['company_name','company_sector','company_size','company_revenue'].forEach(f => {
    const el = document.getElementById(f);
    if (el) c[f] = el.value;
  });
  return c;
}

function getAllAnswers() {
  const saved = loadState();
  return {
    ...((saved && saved.answers) || {}),
    ...getAnswersFromDOM(),
    ...getCompanyFromDOM()
  };
}

// ===== VALIDAZIONE =====
function validateCurrentStep() {
  const info = getStepInfo(currentStep);

  if (info.type === 'company') {
    const name = document.getElementById('company_name');
    if (!name || !name.value.trim()) {
      showValidation('Il nome dell\'azienda è obbligatorio per continuare.');
      return false;
    }
  } else if (info.type === 'dim-intro') {
    const dimId = info.dim.id;
    if (!document.querySelector(`input[name="${dimId}_IMP"]:checked`)) {
      showValidation('Indica l\'importanza strategica di questa area prima di procedere.');
      return false;
    }
  } else if (info.type === 'dim-question') {
    const dimId = info.dim.id;
    const qNum  = info.qIndex; // 1-4
    if (!document.querySelector(`input[name="${dimId}_Q${qNum}"]:checked`)) {
      showValidation('Seleziona una risposta per continuare.');
      return false;
    }
  }

  hideValidation();
  return true;
}

function showValidation(msg) {
  const el = document.getElementById('validationMsg');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
}

function hideValidation() {
  const el = document.getElementById('validationMsg');
  if (el) el.classList.remove('visible');
}

// ===== PROGRESS BAR =====
function updateProgress() {
  const fill    = document.getElementById('progressFill');
  const label   = document.getElementById('progressLabel');
  const counter = document.getElementById('progressCounter');

  const percent = Math.round((currentStep / (TOTAL_STEPS - 1)) * 100);
  if (fill) fill.style.width = `${Math.max(2, percent)}%`;

  if (currentStep === 0) {
    if (label)   label.textContent   = 'Dati Azienda';
    if (counter) counter.textContent = 'Inizio';
    return;
  }

  const info = getStepInfo(currentStep);
  const dimShort = info.dim.nome.split('—')[0].trim().split(',')[0].trim();
  const qLabel   = info.qIndex === 0 ? 'Priorità' : `Domanda ${info.qIndex} di 4`;

  if (label)   label.textContent   = `DIM ${info.dimIndex + 1} — ${dimShort}`;
  if (counter) counter.textContent = qLabel;
}

// ===== RENDER STEP 0 — DATI AZIENDA =====
function renderStep0(savedCompany) {
  const s = savedCompany || {};

  const sectors = ['Manifatturiero / Industria','Commercio / Distribuzione',
    'Servizi alle imprese (B2B)','Servizi alle persone (B2C)','Costruzioni / Edilizia',
    'Agroalimentare','Artigianato','Tecnologia / ICT','Turismo / Hospitality','Salute / Welfare','Altro'];
  const sizes    = ['1-5','6-15','16-30','31-50','51-100','101-250','Oltre 250'];
  const revenues = ['Sotto 500k €','500k — 1M €','1M — 2.5M €','2.5M — 5M €','5M — 10M €','Oltre 10M €'];

  return `
    <div class="step-card">
      <div class="step-header">
        <div class="dim-badge">Scheda Azienda</div>
        <div>
          <div class="step-title">Raccontaci la tua azienda</div>
          <div class="step-desc">Queste informazioni contestualizzano il tuo profilo diagnostico.
            Ci vorranno circa 20 minuti per completare le 8 dimensioni.</div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="company_name">
          Nome Azienda <span class="required">*</span>
        </label>
        <input class="form-input" type="text" id="company_name" name="company_name"
               placeholder="Es. Rossi & Figli Srl" value="${s.company_name || ''}"
               autocomplete="organization">
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label" for="company_sector">Settore</label>
          <select class="form-select" id="company_sector">
            <option value="">Seleziona…</option>
            ${sectors.map(o => `<option value="${o}"${s.company_sector===o?' selected':''}>${o}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="company_size">N° Dipendenti</label>
          <select class="form-select" id="company_size">
            <option value="">Seleziona…</option>
            ${sizes.map(o => `<option value="${o}"${s.company_size===o?' selected':''}>${o}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="company_revenue">
          Fascia Fatturato
          <span style="font-weight:400; color:var(--text-muted)">(opzionale)</span>
        </label>
        <select class="form-select" id="company_revenue">
          <option value="">Preferisco non indicarlo</option>
          ${revenues.map(o => `<option value="${o}"${s.company_revenue===o?' selected':''}>${o}</option>`).join('')}
        </select>
      </div>

      <div id="validationMsg" class="validation-msg"></div>

      <div class="nav-buttons">
        <span></span>
        <button class="btn-nav-next" onclick="nextStep()">
          Inizia il Questionario →
        </button>
      </div>
    </div>
  `;
}

// ===== RENDER: DIM INTRO (hero image + importanza) =====
function renderDimIntroPage(info, savedAnswers) {
  const { dim, meta, dimIndex } = info;
  const dimId  = dim.id;
  const savedA = savedAnswers || {};

  // Classi colore per le 4 opzioni importanza (dal meno al più urgente)
  const impClasses = ['imp-lvl-1', 'imp-lvl-2', 'imp-lvl-3', 'imp-lvl-4'];
  const impOptionsHtml = Object.entries(dim.importanza.opzioni).map(([key, text], idx) => {
    const checked = savedA[`${dimId}_IMP`] === key ? 'checked' : '';
    return `
      <div class="option-item">
        <input type="radio" id="${dimId}_IMP_${key}" name="${dimId}_IMP" value="${key}" ${checked}>
        <label class="option-label" for="${dimId}_IMP_${key}">
          <span class="option-radio"></span>
          <span class="option-dot ${impClasses[idx]}"></span>
          <span class="option-text">${text}</span>
        </label>
      </div>`;
  }).join('');

  return `
    <div class="dim-intro-wrapper">

      <!-- Hero: immagine DIM a tutta larghezza -->
      <div class="dim-hero" style="background-image: url('${meta.immagine}')">
        <div class="dim-hero-gradient"></div>
        <div class="dim-hero-chips">
          <span class="dim-hero-chip" style="background:${meta.color}; color:#fff;">
            DIM ${dimIndex + 1} di 8
          </span>
          <span class="dim-hero-chip dim-hero-chip--tipo">
            ${dim.tipo}
          </span>
        </div>
      </div>

      <!-- Card sotto l'hero -->
      <div class="step-card dim-intro-card" style="
        --dim-accent: ${meta.color};
        --dim-accent-rgb: ${meta.rgb};
        --dim-accent-light: ${meta.light};
      ">
        <!-- Header: titolo + icona -->
        <div class="dim-card-header">
          <div class="dim-card-title-group">
            <div class="dim-tipo-pill">
              ● ${dim.tipo === 'INTERNA' ? 'Dimensione Interna' : 'Dimensione Esterna'}
            </div>
            <h2 class="dim-card-title">${dim.nome}</h2>
            <p class="dim-card-desc">${dim.descrizione}</p>
          </div>
          <div class="dim-icon-badge">
            <img src="${meta.icona}" alt="${dim.nome}">
          </div>
        </div>

        <!-- Domanda importanza -->
        <div class="importance-section">
          <div class="importance-label">🎯 Importanza Strategica — Domanda 1 di 5</div>
          <p class="importance-question">${dim.importanza.testo}</p>
          <div class="options-grid">
            ${impOptionsHtml}
          </div>
        </div>

        <div id="validationMsg" class="validation-msg"></div>

        <div class="nav-buttons">
          <button class="btn-nav-prev" onclick="prevStep()">← Indietro</button>
          <button class="btn-nav-next btn-dim-next" onclick="nextStep()">Avanti →</button>
        </div>
      </div>

    </div>
  `;
}

// ===== RENDER: DIM QUESTION (singola domanda diagnostica) =====
function renderDimQuestionPage(info, savedAnswers) {
  const { dim, meta, dimIndex, qIndex } = info;
  const dimId  = dim.id;
  const savedA = savedAnswers || {};
  const q      = dim.domande[qIndex - 1]; // qIndex 1-4 → array 0-3
  const qKey   = `${dimId}_Q${qIndex}`;

  // Solo classi colore — nessuna etichetta testuale visibile
  const stageClasses = ['stage-s1', 'stage-s2', 'stage-s3', 'stage-s4'];

  const optionsHtml = Object.entries(q.opzioni).map(([key, text], idx) => {
    const checked = savedA[qKey] === key ? 'checked' : '';
    return `
      <div class="option-item">
        <input type="radio" id="${qKey}_${key}" name="${qKey}" value="${key}" ${checked}>
        <label class="option-label" for="${qKey}_${key}">
          <span class="option-radio"></span>
          <span class="option-dot ${stageClasses[idx]}"></span>
          <span class="option-text">${text}</span>
        </label>
      </div>`;
  }).join('');

  const dimShort = dim.nome.split('—')[0].trim().split(',')[0].trim();

  return `
    <div class="step-card dim-question-card" style="
      --dim-accent: ${meta.color};
      --dim-accent-rgb: ${meta.rgb};
      --dim-accent-light: ${meta.light};
    ">
      <!-- Strip compatta in cima con logo DIM -->
      <div class="dim-strip">
        <div class="dim-strip-left">
          <div class="dim-strip-icon">
            <img src="${meta.icona}" alt="${dimShort}">
          </div>
          <div class="dim-strip-info">
            <span class="dim-strip-name">DIM ${dimIndex + 1} — ${dimShort}</span>
            <span class="dim-strip-tipo">${dim.tipo}</span>
          </div>
        </div>
        <span class="dim-strip-counter">Domanda ${qIndex} di 4</span>
      </div>

      <!-- Domanda -->
      <div class="dim-single-question">
        <div class="question-num-badge">Q${qIndex}</div>
        <p class="dim-question-text">${q.testo}</p>
      </div>

      <!-- Opzioni -->
      <div class="options-grid">
        ${optionsHtml}
      </div>

      <div id="validationMsg" class="validation-msg"></div>

      <div class="nav-buttons">
        <button class="btn-nav-prev" onclick="prevStep()">← Indietro</button>
        <button class="btn-nav-next btn-dim-next" onclick="nextStep()">Avanti →</button>
      </div>
    </div>
  `;
}

// ===== RENDER: PAGINA FINALE (step 41) =====
function renderFinalPage() {
  return `
    <div class="step-card final-card">

      <div class="final-icon">
        <img src="assets/loghi/logo-youta.png" alt="YOU.TA">
      </div>

      <h2 class="final-title">Hai completato tutte le 8 dimensioni!</h2>

      <p class="final-subtitle">
        Le tue risposte sono pronte. Rivedi pure le tue scelte tornando indietro,
        oppure invia ora il questionario al team YOU.TA.
      </p>

      <div class="final-recap">
        <div class="final-recap-row">
          <span class="final-recap-label">Dimensioni completate</span>
          <span class="final-recap-value">8 di 8 ✓</span>
        </div>
        <div class="final-recap-row">
          <span class="final-recap-label">Domande risposte</span>
          <span class="final-recap-value">40 di 40 ✓</span>
        </div>
        <div class="final-recap-row">
          <span class="final-recap-label">Cosa succede dopo</span>
          <span class="final-recap-value">Il team YOU.TA ti contatterà con il tuo profilo formativo</span>
        </div>
      </div>

      <div id="validationMsg" class="validation-msg"></div>

      <div class="nav-buttons">
        <button class="btn-nav-prev" onclick="prevStep()">← Torna indietro</button>
        <button class="btn-nav-next btn-send" onclick="submitForm()">
          Invia il Questionario →
        </button>
      </div>

    </div>
  `;
}

// ===== NAVIGAZIONE =====
function nextStep() {
  if (!validateCurrentStep()) return;
  saveState();
  currentStep = Math.min(currentStep + 1, TOTAL_STEPS - 1);
  renderCurrentStep();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevStep() {
  saveState();
  currentStep = Math.max(0, currentStep - 1);
  renderCurrentStep();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCurrentStep() {
  const container = document.getElementById('stepContent');
  if (!container) return;

  const saved        = loadState();
  const savedAnswers = (saved && saved.answers) ? saved.answers : {};
  const savedCompany = (saved && saved.company) ? saved.company : {};

  const info = getStepInfo(currentStep);

  if (info.type === 'company') {
    container.innerHTML = renderStep0(savedCompany);
  } else if (info.type === 'final') {
    container.innerHTML = renderFinalPage();
  } else if (info.type === 'dim-intro') {
    container.innerHTML = renderDimIntroPage(info, savedAnswers);
  } else {
    container.innerHTML = renderDimQuestionPage(info, savedAnswers);
  }

  updateProgress();
}

// ===== INVIO FORM =====
async function submitForm() {
  if (!validateCurrentStep()) return;
  saveState();

  const allData = getAllAnswers();
  const spinner = document.getElementById('spinnerOverlay');
  if (spinner) spinner.classList.add('visible');

  const payload = {
    timestamp: new Date().toISOString(),
    company: {
      name:    allData.company_name    || '',
      sector:  allData.company_sector  || '',
      size:    allData.company_size    || '',
      revenue: allData.company_revenue || ''
    },
    answers: {}
  };

  DIMENSIONS.forEach(dim => {
    const impKey = `${dim.id}_IMP`;
    if (allData[impKey]) payload.answers[impKey] = allData[impKey];
    dim.domande.forEach((q, i) => {
      const qKey = `${dim.id}_Q${i + 1}`;
      if (allData[qKey]) payload.answers[qKey] = allData[qKey];
    });
  });

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method:  'POST',
      body:    JSON.stringify(payload),
      headers: { 'Content-Type': 'text/plain' }
    });
    const result = await res.json();
    if (result.success) {
      clearState();
      window.location.href = 'grazie.html';
    } else {
      throw new Error(result.error || 'Errore sconosciuto');
    }
  } catch (err) {
    if (spinner) spinner.classList.remove('visible');
    // Mostra errore in-page invece dell'alert grezzo
    const errBox = document.getElementById('validationMsg');
    if (errBox) {
      errBox.innerHTML = `
        <strong>Errore durante l'invio.</strong><br>
        ${APPS_SCRIPT_URL === 'INSERISCI_QUI_URL_APPS_SCRIPT'
          ? 'Il sistema non è ancora configurato. Contatta il team YOU.TA.'
          : 'Riprova tra qualche istante. Se il problema persiste contatta il team YOU.TA.'}
      `;
      errBox.classList.add('visible');
    }
  }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  const saved = loadState();
  if (saved && typeof saved.currentStep === 'number') {
    currentStep = saved.currentStep;
  }
  renderCurrentStep();
});
