// ============================================================
// You.TA — Questionario Diagnostico PMI
// Google Apps Script — Backend + Calcolo Scoring
// ============================================================
// ISTRUZIONI DI CONFIGURAZIONE:
// 1. Crea un nuovo Google Sheet con 2 fogli: "Risposte_Grezze" e "Bisogni_Formativi"
// 2. Incolla questo codice in un nuovo progetto Apps Script (Estensioni > Apps Script)
// 3. Sostituisci SHEET_ID con l'ID del tuo Google Sheet (dall'URL)
// 4. Clicca Deploy > Nuova distribuzione > App Web
//    - Esegui come: Me
//    - Accesso: Chiunque
// 5. Copia l'URL generato e incollalo in js/questionnaire.js (APPS_SCRIPT_URL)
// ============================================================

const SHEET_ID = 'INSERISCI_QUI_ID_GOOGLE_SHEET';

// ===== MOLTIPLICATORI IMPORTANZA =====
const IMP_MULT = { A1: 0.25, A2: 0.50, A3: 0.75, A4: 1.00 };

// ===== MATRICE DI SCORING — 86 MODULI (da DocB) =====
// Struttura: { id, label, level, connections: [{dim, q, a, w}] }
// dim = "DIM1"-"DIM8", q = "Q1"-"Q4", a = "A1"-"A4", w = peso

const SCORING_MATRIX = [

  // ===== PER — PERSONE =====
  { id: 'PER.01', label: 'Employer branding e posizionamento', level: 'Base', connections: [
    {dim:'DIM1',q:'Q1',a:'A1',w:0.90},{dim:'DIM1',q:'Q1',a:'A2',w:0.65},{dim:'DIM1',q:'Q3',a:'A1',w:0.35},
    {dim:'DIM4',q:'Q3',a:'A1',w:0.25},{dim:'DIM1',q:'Q1',a:'A3',w:0.20},{dim:'DIM1',q:'Q3',a:'A2',w:0.20},
    {dim:'DIM4',q:'Q3',a:'A2',w:0.15},{dim:'DIM1',q:'Q4',a:'A1',w:0.10},{dim:'DIM1',q:'Q1',a:'A4',w:0.03}
  ]},
  { id: 'PER.02', label: 'Tecniche di selezione e colloquio strutturato', level: 'Operativo', connections: [
    {dim:'DIM1',q:'Q1',a:'A1',w:0.90},{dim:'DIM1',q:'Q1',a:'A2',w:0.85},{dim:'DIM1',q:'Q1',a:'A3',w:0.25},
    {dim:'DIM4',q:'Q1',a:'A1',w:0.15},{dim:'DIM1',q:'Q1',a:'A4',w:0.05}
  ]},
  { id: 'PER.03', label: 'Onboarding efficace e inserimento dei nuovi', level: 'Operativo', connections: [
    {dim:'DIM5',q:'Q3',a:'A1',w:0.95},{dim:'DIM5',q:'Q3',a:'A2',w:0.75},{dim:'DIM1',q:'Q1',a:'A1',w:0.70},
    {dim:'DIM1',q:'Q1',a:'A2',w:0.65},{dim:'DIM1',q:'Q4',a:'A1',w:0.50},{dim:'DIM1',q:'Q4',a:'A2',w:0.40},
    {dim:'DIM1',q:'Q1',a:'A3',w:0.30},{dim:'DIM5',q:'Q3',a:'A3',w:0.25}
  ]},
  { id: 'PER.04', label: 'Mappatura e sviluppo delle competenze', level: 'Operativo', connections: [
    {dim:'DIM1',q:'Q2',a:'A1',w:0.90},{dim:'DIM1',q:'Q2',a:'A2',w:0.85},{dim:'DIM1',q:'Q2',a:'A3',w:0.40},
    {dim:'DIM1',q:'Q2',a:'A4',w:0.05}
  ]},
  { id: 'PER.05', label: 'Sistemi di feedback e valutazione prestazioni', level: 'Operativo', connections: [
    {dim:'DIM7',q:'Q4',a:'A1',w:0.90},{dim:'DIM1',q:'Q2',a:'A1',w:0.80},{dim:'DIM7',q:'Q4',a:'A2',w:0.85},
    {dim:'DIM1',q:'Q2',a:'A2',w:0.75},{dim:'DIM7',q:'Q2',a:'A1',w:0.50},{dim:'DIM1',q:'Q3',a:'A1',w:0.40},
    {dim:'DIM7',q:'Q2',a:'A2',w:0.45},{dim:'DIM7',q:'Q4',a:'A3',w:0.40},{dim:'DIM1',q:'Q2',a:'A3',w:0.35},
    {dim:'DIM1',q:'Q3',a:'A2',w:0.30}
  ]},
  { id: 'PER.06', label: 'Percorsi di carriera e crescita professionale', level: 'Avanzato', connections: [
    {dim:'DIM1',q:'Q2',a:'A3',w:0.80},{dim:'DIM1',q:'Q3',a:'A3',w:0.65},{dim:'DIM1',q:'Q3',a:'A2',w:0.45},
    {dim:'DIM1',q:'Q1',a:'A3',w:0.30},{dim:'DIM1',q:'Q2',a:'A2',w:0.35},{dim:'DIM1',q:'Q2',a:'A1',w:0.25},
    {dim:'DIM7',q:'Q2',a:'A4',w:0.20},{dim:'DIM1',q:'Q1',a:'A4',w:0.10}
  ]},
  { id: 'PER.07', label: 'Retention e fidelizzazione dei collaboratori', level: 'Operativo', connections: [
    {dim:'DIM1',q:'Q3',a:'A1',w:0.95},{dim:'DIM1',q:'Q3',a:'A2',w:0.85},{dim:'DIM1',q:'Q2',a:'A1',w:0.60},
    {dim:'DIM1',q:'Q2',a:'A2',w:0.45},{dim:'DIM1',q:'Q1',a:'A1',w:0.35},{dim:'DIM1',q:'Q3',a:'A3',w:0.35},
    {dim:'DIM1',q:'Q1',a:'A2',w:0.25},{dim:'DIM1',q:'Q3',a:'A4',w:0.05}
  ]},
  { id: 'PER.08', label: 'Welfare aziendale per PMI', level: 'Operativo', connections: [
    {dim:'DIM1',q:'Q3',a:'A1',w:0.75},{dim:'DIM1',q:'Q3',a:'A2',w:0.70},{dim:'DIM3',q:'Q3',a:'A1',w:0.70},
    {dim:'DIM3',q:'Q3',a:'A2',w:0.65},{dim:'DIM1',q:'Q2',a:'A1',w:0.30},{dim:'DIM1',q:'Q3',a:'A3',w:0.30},
    {dim:'DIM1',q:'Q2',a:'A2',w:0.25}
  ]},
  { id: 'PER.09', label: 'Gestione generazionale e diversità', level: 'Avanzato', connections: [
    {dim:'DIM3',q:'Q3',a:'A3',w:0.75},{dim:'DIM1',q:'Q3',a:'A3',w:0.70},{dim:'DIM1',q:'Q3',a:'A2',w:0.35},
    {dim:'DIM3',q:'Q3',a:'A2',w:0.30},{dim:'DIM1',q:'Q3',a:'A1',w:0.20},{dim:'DIM3',q:'Q3',a:'A1',w:0.20},
    {dim:'DIM1',q:'Q2',a:'A3',w:0.20},{dim:'DIM1',q:'Q2',a:'A4',w:0.15},{dim:'DIM1',q:'Q3',a:'A4',w:0.12}
  ]},
  { id: 'PER.10', label: 'Colloquio di uscita e analisi del turnover', level: 'Operativo', connections: [
    {dim:'DIM1',q:'Q4',a:'A1',w:0.85},{dim:'DIM1',q:'Q4',a:'A2',w:0.80},{dim:'DIM1',q:'Q3',a:'A1',w:0.75},
    {dim:'DIM1',q:'Q3',a:'A2',w:0.65},{dim:'DIM1',q:'Q4',a:'A3',w:0.30}
  ]},
  { id: 'PER.11', label: 'Collaborazione con ITS, scuole e università', level: 'Avanzato', connections: [
    {dim:'DIM1',q:'Q1',a:'A3',w:0.75},{dim:'DIM1',q:'Q1',a:'A4',w:0.55},{dim:'DIM1',q:'Q1',a:'A2',w:0.35},
    {dim:'DIM1',q:'Q1',a:'A1',w:0.20}
  ]},

  // ===== LEA — LEADERSHIP =====
  { id: 'LEA.01', label: 'Leadership operativa per responsabili di PMI', level: 'Operativo', connections: [
    {dim:'DIM7',q:'Q2',a:'A1',w:0.85},{dim:'DIM7',q:'Q1',a:'A1',w:0.80},{dim:'DIM7',q:'Q2',a:'A2',w:0.80},
    {dim:'DIM7',q:'Q1',a:'A2',w:0.75},{dim:'DIM8',q:'Q1',a:'A1',w:0.70},{dim:'DIM7',q:'Q4',a:'A1',w:0.65},
    {dim:'DIM8',q:'Q1',a:'A2',w:0.65},{dim:'DIM7',q:'Q4',a:'A2',w:0.60},{dim:'DIM8',q:'Q2',a:'A1',w:0.60},
    {dim:'DIM2',q:'Q4',a:'A1',w:0.55},{dim:'DIM8',q:'Q2',a:'A2',w:0.55},{dim:'DIM2',q:'Q4',a:'A2',w:0.50},
    {dim:'DIM7',q:'Q1',a:'A3',w:0.30}
  ]},
  { id: 'LEA.02', label: 'Delega efficace e costruzione dell\'autonomia', level: 'Operativo', connections: [
    {dim:'DIM7',q:'Q1',a:'A1',w:0.90},{dim:'DIM7',q:'Q1',a:'A2',w:0.85},{dim:'DIM2',q:'Q4',a:'A1',w:0.70},
    {dim:'DIM7',q:'Q2',a:'A1',w:0.70},{dim:'DIM7',q:'Q2',a:'A2',w:0.60},{dim:'DIM7',q:'Q1',a:'A3',w:0.30}
  ]},
  { id: 'LEA.03', label: 'Sviluppo dei responsabili intermedi', level: 'Operativo', connections: [
    {dim:'DIM7',q:'Q2',a:'A1',w:0.90},{dim:'DIM7',q:'Q2',a:'A2',w:0.85},{dim:'DIM7',q:'Q1',a:'A1',w:0.70},
    {dim:'DIM7',q:'Q1',a:'A2',w:0.65},{dim:'DIM2',q:'Q4',a:'A2',w:0.60},{dim:'DIM7',q:'Q4',a:'A1',w:0.60},
    {dim:'DIM1',q:'Q2',a:'A1',w:0.60},{dim:'DIM1',q:'Q2',a:'A2',w:0.55},{dim:'DIM7',q:'Q4',a:'A2',w:0.55},
    {dim:'DIM7',q:'Q2',a:'A3',w:0.45},{dim:'DIM1',q:'Q2',a:'A3',w:0.30},{dim:'DIM1',q:'Q1',a:'A1',w:0.15},
    {dim:'DIM1',q:'Q1',a:'A2',w:0.12},{dim:'DIM1',q:'Q2',a:'A4',w:0.08}
  ]},
  { id: 'LEA.04', label: 'Comunicazione interna efficace', level: 'Base', connections: [
    {dim:'DIM7',q:'Q3',a:'A1',w:0.90},{dim:'DIM7',q:'Q3',a:'A2',w:0.85},{dim:'DIM8',q:'Q2',a:'A1',w:0.70},
    {dim:'DIM2',q:'Q4',a:'A1',w:0.65},{dim:'DIM8',q:'Q2',a:'A2',w:0.65},{dim:'DIM2',q:'Q4',a:'A2',w:0.60},
    {dim:'DIM7',q:'Q3',a:'A3',w:0.35},{dim:'DIM2',q:'Q4',a:'A3',w:0.30},{dim:'DIM8',q:'Q2',a:'A3',w:0.30}
  ]},
  { id: 'LEA.05', label: 'Gestione delle riunioni e momenti collettivi', level: 'Operativo', connections: [
    {dim:'DIM7',q:'Q3',a:'A1',w:0.90},{dim:'DIM7',q:'Q3',a:'A2',w:0.85},{dim:'DIM7',q:'Q3',a:'A3',w:0.40}
  ]},
  { id: 'LEA.06', label: 'Feedback e gestione degli obiettivi individuali', level: 'Operativo', connections: [
    {dim:'DIM7',q:'Q4',a:'A1',w:0.90},{dim:'DIM1',q:'Q2',a:'A1',w:0.70},{dim:'DIM7',q:'Q4',a:'A2',w:0.85},
    {dim:'DIM1',q:'Q2',a:'A2',w:0.65},{dim:'DIM7',q:'Q2',a:'A1',w:0.65},{dim:'DIM7',q:'Q2',a:'A2',w:0.60},
    {dim:'DIM5',q:'Q3',a:'A2',w:0.45},{dim:'DIM7',q:'Q2',a:'A3',w:0.40},{dim:'DIM7',q:'Q4',a:'A3',w:0.40},
    {dim:'DIM1',q:'Q2',a:'A3',w:0.30},{dim:'DIM5',q:'Q3',a:'A3',w:0.30}
  ]},
  { id: 'LEA.07', label: 'Gestione dei conflitti interpersonali', level: 'Operativo', connections: [
    {dim:'DIM8',q:'Q3',a:'A1',w:0.75},{dim:'DIM8',q:'Q3',a:'A2',w:0.70},{dim:'DIM8',q:'Q4',a:'A1',w:0.55},
    {dim:'DIM8',q:'Q4',a:'A2',w:0.50}
  ]},
  { id: 'LEA.08', label: 'Motivazione e coinvolgimento dei collaboratori', level: 'Avanzato', connections: [
    {dim:'DIM8',q:'Q1',a:'A3',w:0.80},{dim:'DIM5',q:'Q4',a:'A3',w:0.65},{dim:'DIM7',q:'Q4',a:'A3',w:0.55},
    {dim:'DIM1',q:'Q3',a:'A3',w:0.60},{dim:'DIM5',q:'Q4',a:'A2',w:0.35},{dim:'DIM8',q:'Q1',a:'A2',w:0.35},
    {dim:'DIM8',q:'Q3',a:'A2',w:0.35},{dim:'DIM1',q:'Q3',a:'A2',w:0.30},{dim:'DIM3',q:'Q3',a:'A2',w:0.25},
    {dim:'DIM5',q:'Q4',a:'A1',w:0.20},{dim:'DIM8',q:'Q1',a:'A1',w:0.20},{dim:'DIM8',q:'Q3',a:'A1',w:0.20},
    {dim:'DIM1',q:'Q3',a:'A1',w:0.20},{dim:'DIM3',q:'Q3',a:'A1',w:0.15},{dim:'DIM7',q:'Q4',a:'A4',w:0.35}
  ]},
  { id: 'LEA.09', label: 'Team building e coesione di gruppo', level: 'Operativo', connections: [
    {dim:'DIM8',q:'Q3',a:'A1',w:0.90},{dim:'DIM8',q:'Q3',a:'A2',w:0.85},{dim:'DIM8',q:'Q1',a:'A1',w:0.60},
    {dim:'DIM8',q:'Q1',a:'A2',w:0.55},{dim:'DIM8',q:'Q3',a:'A3',w:0.35}
  ]},

  // ===== DIG — DIGITALE E AI =====
  { id: 'DIG.01', label: 'Digital mindset per imprenditori e manager', level: 'Base', connections: [
    {dim:'DIM2',q:'Q1',a:'A1',w:0.90},{dim:'DIM2',q:'Q1',a:'A2',w:0.75},{dim:'DIM2',q:'Q3',a:'A1',w:0.75},
    {dim:'DIM2',q:'Q3',a:'A2',w:0.55},{dim:'DIM2',q:'Q2',a:'A1',w:0.50},{dim:'DIM4',q:'Q2',a:'A1',w:0.40}
  ]},
  { id: 'DIG.02', label: 'Panoramica degli strumenti digitali per PMI', level: 'Base', connections: [
    {dim:'DIM2',q:'Q1',a:'A1',w:0.95},{dim:'DIM2',q:'Q1',a:'A2',w:0.80},{dim:'DIM2',q:'Q3',a:'A1',w:0.60}
  ]},
  { id: 'DIG.03', label: 'Introduzione ai software gestionali ERP', level: 'Operativo', connections: [
    {dim:'DIM2',q:'Q1',a:'A2',w:0.85},{dim:'DIM2',q:'Q1',a:'A1',w:0.80},{dim:'DIM5',q:'Q1',a:'A1',w:0.35}
  ]},
  { id: 'DIG.04', label: 'CRM e gestione della relazione con i clienti', level: 'Operativo', connections: [
    {dim:'DIM4',q:'Q4',a:'A2',w:0.80},{dim:'DIM4',q:'Q4',a:'A1',w:0.75},{dim:'DIM2',q:'Q1',a:'A2',w:0.70},
    {dim:'DIM4',q:'Q4',a:'A3',w:0.40}
  ]},
  { id: 'DIG.05', label: 'Automazione dei processi ripetitivi', level: 'Operativo', connections: [
    {dim:'DIM5',q:'Q1',a:'A2',w:0.70},{dim:'DIM5',q:'Q1',a:'A1',w:0.65},{dim:'DIM2',q:'Q1',a:'A2',w:0.60},
    {dim:'DIM2',q:'Q1',a:'A3',w:0.50}
  ]},
  { id: 'DIG.06', label: 'Dati aziendali e decision making', level: 'Operativo', connections: [
    {dim:'DIM2',q:'Q2',a:'A1',w:0.90},{dim:'DIM2',q:'Q2',a:'A2',w:0.85},{dim:'DIM6',q:'Q1',a:'A1',w:0.50},
    {dim:'DIM2',q:'Q2',a:'A3',w:0.40},{dim:'DIM6',q:'Q1',a:'A2',w:0.45},{dim:'DIM6',q:'Q1',a:'A3',w:0.40},
    {dim:'DIM2',q:'Q1',a:'A3',w:0.35}
  ]},
  { id: 'DIG.07', label: 'GDPR e gestione dei dati personali', level: 'Base', connections: [
    {dim:'DIM2',q:'Q1',a:'A1',w:0.75},{dim:'DIM2',q:'Q1',a:'A2',w:0.70}
  ]},
  { id: 'DIG.08', label: 'Sicurezza informatica di base', level: 'Base', connections: [
    {dim:'DIM2',q:'Q1',a:'A1',w:0.75},{dim:'DIM2',q:'Q1',a:'A2',w:0.60}
  ]},
  { id: 'DIG.09', label: 'Cybersecurity avanzata', level: 'Avanzato', connections: [
    {dim:'DIM2',q:'Q1',a:'A4',w:0.80},{dim:'DIM2',q:'Q1',a:'A3',w:0.70}
  ]},
  { id: 'DIG.10', label: 'AI per non tecnici — fondamenti e applicazioni', level: 'Base', connections: [
    {dim:'DIM2',q:'Q3',a:'A1',w:0.95},{dim:'DIM2',q:'Q3',a:'A2',w:0.80},{dim:'DIM2',q:'Q1',a:'A1',w:0.60}
  ]},
  { id: 'DIG.11', label: 'Prompt engineering e AI generativa', level: 'Operativo', connections: [
    {dim:'DIM2',q:'Q3',a:'A2',w:0.90},{dim:'DIM2',q:'Q3',a:'A3',w:0.60},{dim:'DIM2',q:'Q1',a:'A3',w:0.35},
    {dim:'DIM2',q:'Q3',a:'A1',w:0.35}
  ]},
  { id: 'DIG.12', label: 'AI applicata ai processi operativi', level: 'Avanzato', connections: [
    {dim:'DIM2',q:'Q3',a:'A3',w:0.85},{dim:'DIM2',q:'Q3',a:'A4',w:0.75},{dim:'DIM2',q:'Q2',a:'A4',w:0.60},
    {dim:'DIM2',q:'Q2',a:'A3',w:0.55},{dim:'DIM2',q:'Q1',a:'A4',w:0.50},{dim:'DIM2',q:'Q3',a:'A2',w:0.40}
  ]},
  { id: 'DIG.13', label: 'Digital strategy per PMI', level: 'Avanzato', connections: [
    {dim:'DIM2',q:'Q2',a:'A3',w:0.75},{dim:'DIM2',q:'Q3',a:'A3',w:0.65},{dim:'DIM2',q:'Q2',a:'A4',w:0.65},
    {dim:'DIM2',q:'Q3',a:'A4',w:0.65},{dim:'DIM2',q:'Q1',a:'A3',w:0.55},{dim:'DIM2',q:'Q4',a:'A3',w:0.55},
    {dim:'DIM2',q:'Q4',a:'A4',w:0.55},{dim:'DIM2',q:'Q1',a:'A4',w:0.55},{dim:'DIM2',q:'Q2',a:'A2',w:0.45}
  ]},
  { id: 'DIG.14', label: 'Transizione 5.0 e Industria 4.0', level: 'Avanzato', connections: [
    {dim:'DIM6',q:'Q3',a:'A3',w:0.70},{dim:'DIM6',q:'Q3',a:'A2',w:0.45},{dim:'DIM2',q:'Q1',a:'A3',w:0.50},
    {dim:'DIM6',q:'Q3',a:'A1',w:0.25}
  ]},
  { id: 'DIG.15', label: 'Change management digitale', level: 'Operativo', connections: [
    {dim:'DIM2',q:'Q4',a:'A1',w:0.90},{dim:'DIM8',q:'Q2',a:'A1',w:0.85},{dim:'DIM2',q:'Q4',a:'A2',w:0.85},
    {dim:'DIM8',q:'Q2',a:'A2',w:0.80},{dim:'DIM2',q:'Q1',a:'A2',w:0.50},{dim:'DIM2',q:'Q3',a:'A2',w:0.35},
    {dim:'DIM2',q:'Q4',a:'A3',w:0.35}
  ]},

  // ===== ESG — SOSTENIBILITÀ =====
  { id: 'ESG.01', label: 'Introduzione alla sostenibilità aziendale', level: 'Base', connections: [
    {dim:'DIM3',q:'Q1',a:'A1',w:0.95},{dim:'DIM3',q:'Q1',a:'A2',w:0.70},{dim:'DIM3',q:'Q2',a:'A1',w:0.70},
    {dim:'DIM3',q:'Q4',a:'A1',w:0.65}
  ]},
  { id: 'ESG.02', label: 'CSRD e CS3D — cosa cambia per le PMI', level: 'Base', connections: [
    {dim:'DIM3',q:'Q1',a:'A1',w:0.90},{dim:'DIM3',q:'Q1',a:'A2',w:0.85},{dim:'DIM3',q:'Q1',a:'A3',w:0.35}
  ]},
  { id: 'ESG.03', label: 'Misurazione dell\'impronta carbonica', level: 'Operativo', connections: [
    {dim:'DIM3',q:'Q2',a:'A1',w:0.90},{dim:'DIM3',q:'Q2',a:'A2',w:0.85},{dim:'DIM3',q:'Q2',a:'A3',w:0.40}
  ]},
  { id: 'ESG.04', label: 'Efficienza energetica aziendale', level: 'Operativo', connections: [
    {dim:'DIM3',q:'Q2',a:'A1',w:0.85},{dim:'DIM3',q:'Q2',a:'A2',w:0.80},{dim:'DIM3',q:'Q2',a:'A3',w:0.35}
  ]},
  { id: 'ESG.05', label: 'Economia circolare per PMI', level: 'Operativo', connections: [
    {dim:'DIM3',q:'Q2',a:'A1',w:0.70},{dim:'DIM3',q:'Q2',a:'A2',w:0.65},{dim:'DIM3',q:'Q2',a:'A3',w:0.55}
  ]},
  { id: 'ESG.06', label: 'Benessere organizzativo e parità di genere', level: 'Operativo', connections: [
    {dim:'DIM3',q:'Q3',a:'A1',w:0.90},{dim:'DIM3',q:'Q3',a:'A2',w:0.85},{dim:'DIM3',q:'Q3',a:'A3',w:0.40},
    {dim:'DIM3',q:'Q3',a:'A4',w:0.08}
  ]},
  { id: 'ESG.07', label: 'Gestione sostenibile della supply chain', level: 'Operativo', connections: [
    {dim:'DIM3',q:'Q1',a:'A1',w:0.75},{dim:'DIM3',q:'Q1',a:'A2',w:0.70},{dim:'DIM3',q:'Q1',a:'A3',w:0.50}
  ]},
  { id: 'ESG.08', label: 'Costruire un report di sostenibilità', level: 'Avanzato', connections: [
    {dim:'DIM3',q:'Q2',a:'A3',w:0.85},{dim:'DIM3',q:'Q4',a:'A3',w:0.75},{dim:'DIM3',q:'Q4',a:'A2',w:0.60},
    {dim:'DIM3',q:'Q1',a:'A3',w:0.55},{dim:'DIM3',q:'Q2',a:'A2',w:0.55},{dim:'DIM3',q:'Q1',a:'A4',w:0.55},
    {dim:'DIM3',q:'Q2',a:'A4',w:0.65}
  ]},
  { id: 'ESG.09', label: 'Analisi di materialità', level: 'Avanzato', connections: [
    {dim:'DIM3',q:'Q2',a:'A3',w:0.80},{dim:'DIM3',q:'Q4',a:'A3',w:0.65},{dim:'DIM3',q:'Q1',a:'A3',w:0.60},
    {dim:'DIM3',q:'Q1',a:'A4',w:0.55},{dim:'DIM3',q:'Q2',a:'A4',w:0.60},{dim:'DIM3',q:'Q4',a:'A4',w:0.55}
  ]},
  { id: 'ESG.10', label: 'ESG e accesso al credito', level: 'Operativo', connections: [
    {dim:'DIM6',q:'Q2',a:'A1',w:0.70},{dim:'DIM3',q:'Q1',a:'A1',w:0.65},{dim:'DIM6',q:'Q2',a:'A2',w:0.65},
    {dim:'DIM3',q:'Q1',a:'A2',w:0.60},{dim:'DIM3',q:'Q1',a:'A3',w:0.45},{dim:'DIM6',q:'Q2',a:'A3',w:0.40}
  ]},
  { id: 'ESG.11', label: 'Comunicare la sostenibilità senza greenwashing', level: 'Operativo', connections: [
    {dim:'DIM3',q:'Q4',a:'A1',w:0.90},{dim:'DIM3',q:'Q4',a:'A2',w:0.85},{dim:'DIM3',q:'Q1',a:'A2',w:0.55},
    {dim:'DIM3',q:'Q4',a:'A3',w:0.50},{dim:'DIM3',q:'Q1',a:'A3',w:0.45},{dim:'DIM4',q:'Q3',a:'A1',w:0.40},
    {dim:'DIM4',q:'Q3',a:'A2',w:0.35}
  ]},

  // ===== COM — COMMERCIALE =====
  { id: 'COM.01', label: 'Proposta di valore e posizionamento competitivo', level: 'Base', connections: [
    {dim:'DIM4',q:'Q3',a:'A1',w:0.90},{dim:'DIM4',q:'Q3',a:'A2',w:0.85},{dim:'DIM4',q:'Q1',a:'A1',w:0.80},
    {dim:'DIM4',q:'Q1',a:'A2',w:0.70},{dim:'DIM3',q:'Q4',a:'A1',w:0.30},{dim:'DIM4',q:'Q3',a:'A3',w:0.30},
    {dim:'DIM1',q:'Q1',a:'A1',w:0.20}
  ]},
  { id: 'COM.02', label: 'Tecniche di vendita consultiva', level: 'Operativo', connections: [
    {dim:'DIM4',q:'Q1',a:'A1',w:0.90},{dim:'DIM4',q:'Q1',a:'A2',w:0.85},{dim:'DIM4',q:'Q3',a:'A1',w:0.60},
    {dim:'DIM4',q:'Q3',a:'A2',w:0.55},{dim:'DIM4',q:'Q4',a:'A1',w:0.55},{dim:'DIM4',q:'Q4',a:'A2',w:0.50},
    {dim:'DIM4',q:'Q1',a:'A3',w:0.35}
  ]},
  { id: 'COM.03', label: 'Gestione e sviluppo del portafoglio clienti', level: 'Operativo', connections: [
    {dim:'DIM4',q:'Q4',a:'A1',w:0.90},{dim:'DIM4',q:'Q4',a:'A2',w:0.85},{dim:'DIM4',q:'Q1',a:'A3',w:0.55},
    {dim:'DIM4',q:'Q4',a:'A3',w:0.40}
  ]},
  { id: 'COM.04', label: 'Fondamenti di marketing digitale per PMI', level: 'Base', connections: [
    {dim:'DIM4',q:'Q2',a:'A1',w:0.90},{dim:'DIM4',q:'Q1',a:'A1',w:0.80},{dim:'DIM4',q:'Q1',a:'A2',w:0.75},
    {dim:'DIM4',q:'Q2',a:'A2',w:0.70}
  ]},
  { id: 'COM.05', label: 'SEO — essere trovati su Google', level: 'Operativo', connections: [
    {dim:'DIM4',q:'Q2',a:'A1',w:0.85},{dim:'DIM4',q:'Q2',a:'A2',w:0.80},{dim:'DIM4',q:'Q2',a:'A3',w:0.45}
  ]},
  { id: 'COM.06', label: 'Advertising digitale — Google Ads e Meta Ads', level: 'Operativo', connections: [
    {dim:'DIM4',q:'Q2',a:'A2',w:0.70},{dim:'DIM4',q:'Q1',a:'A2',w:0.55},{dim:'DIM4',q:'Q2',a:'A3',w:0.55}
  ]},
  { id: 'COM.07', label: 'Social media strategy per PMI', level: 'Operativo', connections: [
    {dim:'DIM4',q:'Q2',a:'A1',w:0.85},{dim:'DIM4',q:'Q2',a:'A2',w:0.80},{dim:'DIM4',q:'Q1',a:'A1',w:0.65},
    {dim:'DIM4',q:'Q1',a:'A2',w:0.60},{dim:'DIM3',q:'Q4',a:'A2',w:0.35}
  ]},
  { id: 'COM.08', label: 'LinkedIn per il B2B', level: 'Operativo', connections: [
    {dim:'DIM4',q:'Q2',a:'A1',w:0.75},{dim:'DIM4',q:'Q2',a:'A2',w:0.70},{dim:'DIM4',q:'Q1',a:'A1',w:0.60},
    {dim:'DIM4',q:'Q1',a:'A2',w:0.55},{dim:'DIM4',q:'Q2',a:'A3',w:0.55}
  ]},
  { id: 'COM.09', label: 'Content marketing e storytelling aziendale', level: 'Operativo', connections: [
    {dim:'DIM4',q:'Q3',a:'A1',w:0.70},{dim:'DIM4',q:'Q2',a:'A1',w:0.70},{dim:'DIM4',q:'Q3',a:'A2',w:0.60},
    {dim:'DIM4',q:'Q2',a:'A2',w:0.60},{dim:'DIM3',q:'Q4',a:'A2',w:0.40},{dim:'DIM4',q:'Q3',a:'A3',w:0.45},
    {dim:'DIM3',q:'Q4',a:'A1',w:0.45},{dim:'DIM3',q:'Q4',a:'A3',w:0.35}
  ]},
  { id: 'COM.10', label: 'Email marketing e marketing automation', level: 'Operativo', connections: [
    {dim:'DIM4',q:'Q4',a:'A1',w:0.75},{dim:'DIM4',q:'Q4',a:'A2',w:0.70},{dim:'DIM4',q:'Q2',a:'A2',w:0.60},
    {dim:'DIM4',q:'Q2',a:'A3',w:0.55}
  ]},
  { id: 'COM.11', label: 'Analisi dei dati commerciali e KPI', level: 'Avanzato', connections: [
    {dim:'DIM2',q:'Q2',a:'A3',w:0.75},{dim:'DIM4',q:'Q4',a:'A3',w:0.75},{dim:'DIM2',q:'Q2',a:'A2',w:0.65},
    {dim:'DIM4',q:'Q1',a:'A3',w:0.65},{dim:'DIM4',q:'Q2',a:'A3',w:0.55},{dim:'DIM4',q:'Q3',a:'A3',w:0.50},
    {dim:'DIM4',q:'Q4',a:'A4',w:0.65},{dim:'DIM2',q:'Q2',a:'A1',w:0.35},{dim:'DIM4',q:'Q2',a:'A4',w:0.50},
    {dim:'DIM4',q:'Q3',a:'A4',w:0.30},{dim:'DIM4',q:'Q1',a:'A4',w:0.55}
  ]},
  { id: 'COM.12', label: 'Internazionalizzazione digitale', level: 'Avanzato', connections: [
    {dim:'DIM4',q:'Q1',a:'A4',w:0.75},{dim:'DIM4',q:'Q1',a:'A3',w:0.70},{dim:'DIM4',q:'Q3',a:'A4',w:0.40},
    {dim:'DIM4',q:'Q2',a:'A4',w:0.35},{dim:'DIM4',q:'Q4',a:'A4',w:0.30}
  ]},

  // ===== FIN — FINANZA =====
  { id: 'FIN.01', label: 'Leggere e interpretare il bilancio', level: 'Base', connections: [
    {dim:'DIM6',q:'Q1',a:'A1',w:0.95},{dim:'DIM6',q:'Q1',a:'A2',w:0.80},{dim:'DIM6',q:'Q2',a:'A1',w:0.55},
    {dim:'DIM6',q:'Q2',a:'A2',w:0.35},{dim:'DIM2',q:'Q1',a:'A1',w:0.30}
  ]},
  { id: 'FIN.02', label: 'Indicatori finanziari essenziali per imprenditori', level: 'Base', connections: [
    {dim:'DIM6',q:'Q1',a:'A1',w:0.90},{dim:'DIM6',q:'Q1',a:'A2',w:0.85},{dim:'DIM6',q:'Q4',a:'A1',w:0.75},
    {dim:'DIM2',q:'Q2',a:'A1',w:0.70},{dim:'DIM2',q:'Q2',a:'A2',w:0.65},{dim:'DIM6',q:'Q2',a:'A1',w:0.55}
  ]},
  { id: 'FIN.03', label: 'Cash flow management', level: 'Operativo', connections: [
    {dim:'DIM6',q:'Q1',a:'A1',w:0.85},{dim:'DIM6',q:'Q1',a:'A2',w:0.80}
  ]},
  { id: 'FIN.04', label: 'Budget e controllo di gestione per PMI', level: 'Operativo', connections: [
    {dim:'DIM2',q:'Q2',a:'A1',w:0.80},{dim:'DIM6',q:'Q4',a:'A1',w:0.80},{dim:'DIM6',q:'Q1',a:'A1',w:0.75},
    {dim:'DIM2',q:'Q2',a:'A2',w:0.75},{dim:'DIM6',q:'Q4',a:'A2',w:0.75},{dim:'DIM6',q:'Q1',a:'A2',w:0.70},
    {dim:'DIM6',q:'Q1',a:'A3',w:0.65},{dim:'DIM6',q:'Q4',a:'A3',w:0.55}
  ]},
  { id: 'FIN.05', label: 'Analisi della redditività per prodotto e cliente', level: 'Operativo', connections: [
    {dim:'DIM6',q:'Q1',a:'A3',w:0.75},{dim:'DIM6',q:'Q4',a:'A2',w:0.75},{dim:'DIM6',q:'Q1',a:'A2',w:0.65},
    {dim:'DIM6',q:'Q4',a:'A3',w:0.60},{dim:'DIM4',q:'Q4',a:'A3',w:0.45},{dim:'DIM4',q:'Q4',a:'A4',w:0.25}
  ]},
  { id: 'FIN.06', label: 'Accesso al credito e rating bancario', level: 'Operativo', connections: [
    {dim:'DIM6',q:'Q2',a:'A1',w:0.90},{dim:'DIM6',q:'Q2',a:'A2',w:0.85},{dim:'DIM6',q:'Q2',a:'A3',w:0.40},
    {dim:'DIM3',q:'Q1',a:'A2',w:0.35},{dim:'DIM6',q:'Q3',a:'A1',w:0.35},{dim:'DIM6',q:'Q3',a:'A2',w:0.30}
  ]},
  { id: 'FIN.07', label: 'Strumenti di finanza agevolata per PMI', level: 'Base', connections: [
    {dim:'DIM6',q:'Q3',a:'A1',w:0.90},{dim:'DIM6',q:'Q3',a:'A2',w:0.85},{dim:'DIM6',q:'Q3',a:'A3',w:0.35},
    {dim:'DIM3',q:'Q1',a:'A1',w:0.30}
  ]},
  { id: 'FIN.08', label: 'Fondi Interprofessionali e finanziamento formazione', level: 'Base', connections: [
    {dim:'DIM6',q:'Q3',a:'A1',w:0.85},{dim:'DIM6',q:'Q3',a:'A2',w:0.80},{dim:'DIM1',q:'Q2',a:'A1',w:0.70},
    {dim:'DIM1',q:'Q2',a:'A2',w:0.65},{dim:'DIM1',q:'Q2',a:'A3',w:0.25}
  ]},
  { id: 'FIN.09', label: 'Pianificazione finanziaria strategica', level: 'Avanzato', connections: [
    {dim:'DIM6',q:'Q4',a:'A3',w:0.85},{dim:'DIM2',q:'Q2',a:'A3',w:0.70},{dim:'DIM6',q:'Q1',a:'A3',w:0.70},
    {dim:'DIM6',q:'Q2',a:'A3',w:0.70},{dim:'DIM6',q:'Q3',a:'A3',w:0.60},{dim:'DIM6',q:'Q4',a:'A2',w:0.60},
    {dim:'DIM6',q:'Q2',a:'A2',w:0.55},{dim:'DIM6',q:'Q4',a:'A1',w:0.45},{dim:'DIM2',q:'Q2',a:'A4',w:0.60},
    {dim:'DIM6',q:'Q1',a:'A4',w:0.60},{dim:'DIM6',q:'Q2',a:'A4',w:0.60},{dim:'DIM6',q:'Q4',a:'A4',w:0.65},
    {dim:'DIM6',q:'Q3',a:'A4',w:0.55}
  ]},
  { id: 'FIN.10', label: 'Valutazione aziendale — basi', level: 'Avanzato', connections: [
    {dim:'DIM6',q:'Q4',a:'A4',w:0.80},{dim:'DIM6',q:'Q4',a:'A3',w:0.70},{dim:'DIM6',q:'Q2',a:'A3',w:0.60},
    {dim:'DIM6',q:'Q2',a:'A4',w:0.55},{dim:'DIM6',q:'Q1',a:'A4',w:0.40}
  ]},

  // ===== KNO — CONOSCENZA =====
  { id: 'KNO.01', label: 'Documentare i processi aziendali', level: 'Base', connections: [
    {dim:'DIM5',q:'Q1',a:'A1',w:0.95},{dim:'DIM5',q:'Q1',a:'A2',w:0.85},{dim:'DIM1',q:'Q4',a:'A1',w:0.65},
    {dim:'DIM5',q:'Q2',a:'A1',w:0.65},{dim:'DIM1',q:'Q4',a:'A2',w:0.55},{dim:'DIM5',q:'Q3',a:'A1',w:0.55},
    {dim:'DIM2',q:'Q1',a:'A1',w:0.40},{dim:'DIM7',q:'Q3',a:'A1',w:0.40},{dim:'DIM2',q:'Q1',a:'A2',w:0.35},
    {dim:'DIM5',q:'Q1',a:'A3',w:0.30}
  ]},
  { id: 'KNO.02', label: 'Trasferimento del know-how tacito', level: 'Operativo', connections: [
    {dim:'DIM5',q:'Q2',a:'A1',w:0.90},{dim:'DIM1',q:'Q4',a:'A1',w:0.85},{dim:'DIM5',q:'Q2',a:'A2',w:0.80},
    {dim:'DIM5',q:'Q3',a:'A1',w:0.80},{dim:'DIM1',q:'Q4',a:'A2',w:0.75},{dim:'DIM5',q:'Q3',a:'A2',w:0.65},
    {dim:'DIM5',q:'Q1',a:'A1',w:0.55},{dim:'DIM5',q:'Q1',a:'A2',w:0.50},{dim:'DIM1',q:'Q4',a:'A3',w:0.20}
  ]},
  { id: 'KNO.03', label: 'Strumenti digitali per la gestione della conoscenza', level: 'Operativo', connections: [
    {dim:'DIM5',q:'Q1',a:'A2',w:0.70},{dim:'DIM5',q:'Q1',a:'A3',w:0.60},{dim:'DIM7',q:'Q3',a:'A2',w:0.55},
    {dim:'DIM7',q:'Q3',a:'A3',w:0.50},{dim:'DIM2',q:'Q1',a:'A3',w:0.40}
  ]},
  { id: 'KNO.04', label: 'Piani di successione operativa', level: 'Operativo', connections: [
    {dim:'DIM1',q:'Q4',a:'A1',w:0.90},{dim:'DIM5',q:'Q2',a:'A1',w:0.90},{dim:'DIM5',q:'Q2',a:'A2',w:0.85},
    {dim:'DIM1',q:'Q4',a:'A2',w:0.80},{dim:'DIM5',q:'Q1',a:'A1',w:0.60},{dim:'DIM5',q:'Q1',a:'A2',w:0.55},
    {dim:'DIM5',q:'Q2',a:'A3',w:0.35},{dim:'DIM1',q:'Q4',a:'A3',w:0.30},{dim:'DIM1',q:'Q4',a:'A4',w:0.05}
  ]},
  { id: 'KNO.05', label: 'Formazione interna — il dipendente come formatore', level: 'Operativo', connections: [
    {dim:'DIM5',q:'Q3',a:'A1',w:0.85},{dim:'DIM5',q:'Q4',a:'A1',w:0.80},{dim:'DIM5',q:'Q3',a:'A2',w:0.80},
    {dim:'DIM5',q:'Q4',a:'A2',w:0.75},{dim:'DIM5',q:'Q2',a:'A1',w:0.60},{dim:'DIM5',q:'Q2',a:'A2',w:0.55},
    {dim:'DIM5',q:'Q3',a:'A3',w:0.40}
  ]},
  { id: 'KNO.06', label: 'Skill mapping organizzativo', level: 'Operativo', connections: [
    {dim:'DIM5',q:'Q4',a:'A1',w:0.75},{dim:'DIM5',q:'Q4',a:'A2',w:0.70},{dim:'DIM1',q:'Q2',a:'A1',w:0.65},
    {dim:'DIM1',q:'Q2',a:'A2',w:0.60},{dim:'DIM5',q:'Q2',a:'A2',w:0.60},{dim:'DIM5',q:'Q2',a:'A3',w:0.55},
    {dim:'DIM5',q:'Q4',a:'A3',w:0.45},{dim:'DIM1',q:'Q2',a:'A3',w:0.30}
  ]},
  { id: 'KNO.07', label: 'Cultura dell\'apprendimento organizzativo', level: 'Avanzato', connections: [
    {dim:'DIM8',q:'Q4',a:'A3',w:0.80},{dim:'DIM5',q:'Q4',a:'A3',w:0.75},{dim:'DIM5',q:'Q4',a:'A2',w:0.65},
    {dim:'DIM8',q:'Q1',a:'A3',w:0.65},{dim:'DIM8',q:'Q3',a:'A3',w:0.55},{dim:'DIM8',q:'Q2',a:'A3',w:0.50},
    {dim:'DIM5',q:'Q3',a:'A3',w:0.45},{dim:'DIM5',q:'Q2',a:'A3',w:0.40},{dim:'DIM8',q:'Q4',a:'A2',w:0.45},
    {dim:'DIM8',q:'Q4',a:'A4',w:0.60},{dim:'DIM5',q:'Q4',a:'A4',w:0.50},{dim:'DIM5',q:'Q2',a:'A4',w:0.20},
    {dim:'DIM5',q:'Q3',a:'A4',w:0.20},{dim:'DIM8',q:'Q1',a:'A4',w:0.55},{dim:'DIM8',q:'Q2',a:'A4',w:0.50},
    {dim:'DIM8',q:'Q4',a:'A1',w:0.25},{dim:'DIM5',q:'Q4',a:'A1',w:0.20}
  ]},
  { id: 'KNO.08', label: 'Lean manufacturing per PMI', level: 'Operativo', connections: [
    {dim:'DIM5',q:'Q1',a:'A1',w:0.75},{dim:'DIM5',q:'Q1',a:'A2',w:0.70},{dim:'DIM5',q:'Q1',a:'A3',w:0.55},
    {dim:'DIM5',q:'Q1',a:'A4',w:0.20}
  ]},
  { id: 'KNO.09', label: 'Gestione della qualità e certificazioni', level: 'Operativo', connections: [
    {dim:'DIM5',q:'Q1',a:'A3',w:0.70},{dim:'DIM5',q:'Q1',a:'A4',w:0.25}
  ]},
  { id: 'KNO.10', label: 'Innovazione di prodotto e processo', level: 'Avanzato', connections: [
    {dim:'DIM2',q:'Q3',a:'A4',w:0.75},{dim:'DIM2',q:'Q3',a:'A3',w:0.70},{dim:'DIM4',q:'Q3',a:'A4',w:0.70},
    {dim:'DIM4',q:'Q3',a:'A3',w:0.45},{dim:'DIM5',q:'Q1',a:'A4',w:0.30}
  ]},

  // ===== STR — STRATEGIA =====
  { id: 'STR.01', label: 'Pensiero strategico e pianificazione per PMI', level: 'Avanzato', connections: [
    {dim:'DIM6',q:'Q4',a:'A3',w:0.75},{dim:'DIM2',q:'Q2',a:'A3',w:0.65},{dim:'DIM4',q:'Q3',a:'A3',w:0.60},
    {dim:'DIM7',q:'Q1',a:'A3',w:0.55},{dim:'DIM2',q:'Q2',a:'A4',w:0.55},{dim:'DIM4',q:'Q1',a:'A3',w:0.45},
    {dim:'DIM6',q:'Q4',a:'A4',w:0.60},{dim:'DIM7',q:'Q2',a:'A3',w:0.45},{dim:'DIM4',q:'Q1',a:'A4',w:0.40},
    {dim:'DIM4',q:'Q3',a:'A4',w:0.55},{dim:'DIM2',q:'Q3',a:'A4',w:0.35},{dim:'DIM2',q:'Q4',a:'A4',w:0.30},
    {dim:'DIM4',q:'Q4',a:'A4',w:0.30},{dim:'DIM6',q:'Q1',a:'A4',w:0.30},{dim:'DIM7',q:'Q1',a:'A4',w:0.45},
    {dim:'DIM4',q:'Q2',a:'A4',w:0.25},{dim:'DIM6',q:'Q2',a:'A4',w:0.25},{dim:'DIM6',q:'Q3',a:'A4',w:0.25},
    {dim:'DIM7',q:'Q2',a:'A4',w:0.25},{dim:'DIM2',q:'Q1',a:'A4',w:0.20},{dim:'DIM3',q:'Q4',a:'A4',w:0.20},
    {dim:'DIM8',q:'Q2',a:'A4',w:0.20},{dim:'DIM7',q:'Q3',a:'A4',w:0.18},{dim:'DIM5',q:'Q2',a:'A4',w:0.15},
    {dim:'DIM8',q:'Q1',a:'A4',w:0.15},{dim:'DIM8',q:'Q4',a:'A4',w:0.15},{dim:'DIM5',q:'Q3',a:'A4',w:0.12},
    {dim:'DIM1',q:'Q3',a:'A4',w:0.10},{dim:'DIM1',q:'Q4',a:'A4',w:0.10}
  ]},
  { id: 'STR.02', label: 'Gestione del cambiamento organizzativo', level: 'Operativo', connections: [
    {dim:'DIM8',q:'Q2',a:'A1',w:0.90},{dim:'DIM8',q:'Q2',a:'A2',w:0.85},{dim:'DIM2',q:'Q4',a:'A1',w:0.85},
    {dim:'DIM2',q:'Q4',a:'A2',w:0.80},{dim:'DIM8',q:'Q4',a:'A1',w:0.65},{dim:'DIM8',q:'Q4',a:'A2',w:0.60},
    {dim:'DIM7',q:'Q3',a:'A1',w:0.55},{dim:'DIM7',q:'Q3',a:'A2',w:0.50},{dim:'DIM8',q:'Q1',a:'A1',w:0.50},
    {dim:'DIM8',q:'Q1',a:'A2',w:0.45},{dim:'DIM2',q:'Q4',a:'A3',w:0.40},{dim:'DIM8',q:'Q2',a:'A3',w:0.40},
    {dim:'DIM8',q:'Q4',a:'A3',w:0.35},{dim:'DIM2',q:'Q4',a:'A4',w:0.08}
  ]},
  { id: 'STR.03', label: 'Problem solving e decisione strutturata', level: 'Operativo', connections: [
    {dim:'DIM2',q:'Q2',a:'A1',w:0.80},{dim:'DIM6',q:'Q4',a:'A1',w:0.80},{dim:'DIM8',q:'Q4',a:'A1',w:0.80},
    {dim:'DIM6',q:'Q4',a:'A2',w:0.75},{dim:'DIM2',q:'Q2',a:'A2',w:0.75},{dim:'DIM8',q:'Q4',a:'A2',w:0.75},
    {dim:'DIM7',q:'Q1',a:'A1',w:0.55},{dim:'DIM7',q:'Q1',a:'A2',w:0.50}
  ]},
  { id: 'STR.04', label: 'Project management di base', level: 'Operativo', connections: [
    {dim:'DIM2',q:'Q4',a:'A1',w:0.75},{dim:'DIM2',q:'Q4',a:'A2',w:0.70},{dim:'DIM3',q:'Q2',a:'A2',w:0.60},
    {dim:'DIM3',q:'Q2',a:'A3',w:0.55},{dim:'DIM5',q:'Q1',a:'A2',w:0.40}
  ]},
  { id: 'STR.05', label: 'Cultura aziendale e valori condivisi', level: 'Avanzato', connections: [
    {dim:'DIM8',q:'Q1',a:'A3',w:0.80},{dim:'DIM8',q:'Q3',a:'A3',w:0.80},{dim:'DIM5',q:'Q4',a:'A3',w:0.60},
    {dim:'DIM7',q:'Q3',a:'A3',w:0.60},{dim:'DIM7',q:'Q4',a:'A3',w:0.60},{dim:'DIM8',q:'Q4',a:'A3',w:0.60},
    {dim:'DIM3',q:'Q3',a:'A3',w:0.55},{dim:'DIM5',q:'Q4',a:'A2',w:0.45},{dim:'DIM7',q:'Q4',a:'A2',w:0.45},
    {dim:'DIM3',q:'Q3',a:'A2',w:0.40},{dim:'DIM7',q:'Q4',a:'A1',w:0.40},{dim:'DIM5',q:'Q4',a:'A1',w:0.35},
    {dim:'DIM1',q:'Q3',a:'A1',w:0.30},{dim:'DIM3',q:'Q3',a:'A1',w:0.30},{dim:'DIM8',q:'Q3',a:'A2',w:0.40},
    {dim:'DIM8',q:'Q1',a:'A2',w:0.40},{dim:'DIM8',q:'Q3',a:'A1',w:0.20},{dim:'DIM8',q:'Q1',a:'A1',w:0.20},
    {dim:'DIM5',q:'Q4',a:'A4',w:0.55},{dim:'DIM7',q:'Q3',a:'A4',w:0.55},{dim:'DIM7',q:'Q4',a:'A4',w:0.55},
    {dim:'DIM8',q:'Q1',a:'A4',w:0.60},{dim:'DIM8',q:'Q3',a:'A4',w:0.60},{dim:'DIM8',q:'Q4',a:'A4',w:0.55},
    {dim:'DIM3',q:'Q3',a:'A4',w:0.50}
  ]},
  { id: 'STR.06', label: 'Resilienza organizzativa e gestione delle crisi', level: 'Avanzato', connections: [
    {dim:'DIM8',q:'Q4',a:'A3',w:0.85},{dim:'DIM8',q:'Q2',a:'A3',w:0.80},{dim:'DIM8',q:'Q3',a:'A3',w:0.80},
    {dim:'DIM8',q:'Q1',a:'A3',w:0.65},{dim:'DIM8',q:'Q2',a:'A4',w:0.65},{dim:'DIM8',q:'Q3',a:'A4',w:0.60},
    {dim:'DIM8',q:'Q4',a:'A2',w:0.30},{dim:'DIM8',q:'Q3',a:'A2',w:0.40},{dim:'DIM8',q:'Q2',a:'A2',w:0.45},
    {dim:'DIM8',q:'Q2',a:'A1',w:0.20},{dim:'DIM8',q:'Q3',a:'A1',w:0.20},{dim:'DIM8',q:'Q4',a:'A1',w:0.15}
  ]},
  { id: 'STR.07', label: 'Modelli organizzativi per PMI in crescita', level: 'Avanzato', connections: [
    {dim:'DIM7',q:'Q1',a:'A3',w:0.80},{dim:'DIM5',q:'Q2',a:'A3',w:0.75},{dim:'DIM7',q:'Q2',a:'A3',w:0.75},
    {dim:'DIM5',q:'Q2',a:'A2',w:0.60},{dim:'DIM7',q:'Q1',a:'A2',w:0.60},{dim:'DIM5',q:'Q2',a:'A1',w:0.50},
    {dim:'DIM7',q:'Q1',a:'A1',w:0.45},{dim:'DIM1',q:'Q4',a:'A3',w:0.35},{dim:'DIM7',q:'Q1',a:'A4',w:0.55},
    {dim:'DIM1',q:'Q4',a:'A1',w:0.30},{dim:'DIM5',q:'Q2',a:'A4',w:0.55},{dim:'DIM7',q:'Q2',a:'A4',w:0.55},
    {dim:'DIM1',q:'Q2',a:'A4',w:0.20},{dim:'DIM1',q:'Q4',a:'A2',w:0.20},{dim:'DIM5',q:'Q1',a:'A4',w:0.20},
    {dim:'DIM7',q:'Q3',a:'A4',w:0.20},{dim:'DIM7',q:'Q4',a:'A4',w:0.18},{dim:'DIM5',q:'Q3',a:'A4',w:0.15},
    {dim:'DIM5',q:'Q4',a:'A4',w:0.15},{dim:'DIM8',q:'Q3',a:'A4',w:0.15},{dim:'DIM1',q:'Q4',a:'A4',w:0.12}
  ]},
  { id: 'STR.08', label: 'Sostenibilità del modello di business', level: 'Avanzato', connections: [
    {dim:'DIM3',q:'Q1',a:'A4',w:0.75},{dim:'DIM3',q:'Q4',a:'A4',w:0.70},{dim:'DIM3',q:'Q1',a:'A3',w:0.65},
    {dim:'DIM3',q:'Q2',a:'A4',w:0.40},{dim:'DIM3',q:'Q3',a:'A4',w:0.30},{dim:'DIM6',q:'Q3',a:'A4',w:0.30},
    {dim:'DIM7',q:'Q1',a:'A4',w:0.20}
  ]}

];

// ===== CALCOLO SCORE =====
function computeScores(answers) {
  const scores = {};

  for (const module of SCORING_MATRIX) {
    let score = 0;

    for (const conn of module.connections) {
      const answerKey = `${conn.dim}_${conn.q}`;
      if (answers[answerKey] === conn.a) {
        const impKey = `${conn.dim}_IMP`;
        const impVal = IMP_MULT[answers[impKey]] || 0.50; // default 0.50 se IMP mancante
        score += conn.w * impVal;
      }
    }

    scores[module.id] = parseFloat(score.toFixed(4));
  }

  return scores;
}

// Calcola score per dimensione (media degli stadi scelti × importanza)
function computeDimensionScores(answers) {
  const dimScores = {};
  const stageValues = { A1: 1, A2: 2, A3: 3, A4: 4 };

  for (let i = 1; i <= 8; i++) {
    const dimId = `DIM${i}`;
    let stageSum = 0;
    let count = 0;

    for (let q = 1; q <= 4; q++) {
      const key = `${dimId}_Q${q}`;
      const val = stageValues[answers[key]];
      if (val) { stageSum += val; count++; }
    }

    const impMult = IMP_MULT[answers[`${dimId}_IMP`]] || 0.50;
    const avgStage = count > 0 ? (stageSum / count) : 0;
    dimScores[dimId] = parseFloat((avgStage * impMult).toFixed(3));
  }

  return dimScores;
}

// ===== COSTRUZIONE RIGHE SHEET =====

// Intestazioni Tab 1 — da eseguire SOLO LA PRIMA VOLTA (o manualmente)
function setupHeaders() {
  const ss = SpreadsheetApp.openById(SHEET_ID);

  // Tab 1 intestazioni
  const sheet1 = ss.getSheetByName('Risposte_Grezze');
  if (sheet1 && sheet1.getLastRow() === 0) {
    const headers1 = ['Timestamp', 'ID', 'Azienda', 'Settore', 'N_Dipendenti', 'Fatturato'];
    // 8 dimensioni × 5 domande
    for (let d = 1; d <= 8; d++) {
      headers1.push(`DIM${d}_IMP`);
      for (let q = 1; q <= 4; q++) headers1.push(`DIM${d}_Q${q}`);
    }
    sheet1.appendRow(headers1);
    sheet1.getRange(1, 1, 1, headers1.length).setFontWeight('bold');
  }

  // Tab 2 intestazioni
  const sheet2 = ss.getSheetByName('Bisogni_Formativi');
  if (sheet2 && sheet2.getLastRow() === 0) {
    const headers2 = ['Timestamp', 'ID', 'Azienda', 'Settore'];
    for (let d = 1; d <= 8; d++) headers2.push(`DIM${d}_score`);
    SCORING_MATRIX.forEach(m => headers2.push(m.id));
    headers2.push('Top1', 'Top2', 'Top3', 'Top4', 'Top5');
    sheet2.appendRow(headers2);
    sheet2.getRange(1, 1, 1, headers2.length).setFontWeight('bold');
  }
}

function buildRawRow(data, uid) {
  const answers = data.answers || {};
  const company = data.company || {};

  const row = [
    data.timestamp || new Date().toISOString(),
    uid,
    company.name || '',
    company.sector || '',
    company.size || '',
    company.revenue || ''
  ];

  for (let d = 1; d <= 8; d++) {
    const dimId = `DIM${d}`;
    row.push(answers[`${dimId}_IMP`] || '');
    for (let q = 1; q <= 4; q++) {
      row.push(answers[`${dimId}_Q${q}`] || '');
    }
  }
  return row;
}

function buildScoreRow(data, uid, dimScores, moduleScores) {
  const company = data.company || {};

  const row = [
    data.timestamp || new Date().toISOString(),
    uid,
    company.name || '',
    company.sector || ''
  ];

  // Score dimensioni
  for (let d = 1; d <= 8; d++) {
    row.push(dimScores[`DIM${d}`] || 0);
  }

  // Score moduli (in ordine della matrice)
  const sortedModules = Object.entries(moduleScores).sort((a, b) => b[1] - a[1]);
  const scoreMap = Object.fromEntries(sortedModules);

  SCORING_MATRIX.forEach(m => row.push(scoreMap[m.id] || 0));

  // Top 5 moduli
  sortedModules.slice(0, 5).forEach(([id, score]) => {
    const mod = SCORING_MATRIX.find(m => m.id === id);
    row.push(`${id} — ${mod ? mod.label : ''} (${score.toFixed(3)})`);
  });

  return row;
}

// ===== ENTRY POINT =====
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const uid = Utilities.getUuid();

    // Calcola scores
    const answers = data.answers || {};
    const dimScores = computeDimensionScores(answers);
    const moduleScores = computeScores(answers);

    // Scrivi su Tab 1
    const sheet1 = ss.getSheetByName('Risposte_Grezze');
    sheet1.appendRow(buildRawRow(data, uid));

    // Scrivi su Tab 2
    const sheet2 = ss.getSheetByName('Bisogni_Formativi');
    sheet2.appendRow(buildScoreRow(data, uid, dimScores, moduleScores));

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, id: uid }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch(err) {
    Logger.log('Errore: ' + err.message + '\n' + err.stack);
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Funzione di test (esegui dalla console Apps Script)
function testWithSampleData() {
  const sample = {
    timestamp: new Date().toISOString(),
    company: { name: 'Test Srl', sector: 'Manifatturiero', size: '16-30', revenue: '1M — 2.5M €' },
    answers: {
      DIM1_IMP: 'A3', DIM1_Q1: 'A1', DIM1_Q2: 'A2', DIM1_Q3: 'A1', DIM1_Q4: 'A2',
      DIM2_IMP: 'A2', DIM2_Q1: 'A1', DIM2_Q2: 'A1', DIM2_Q3: 'A1', DIM2_Q4: 'A1',
      DIM3_IMP: 'A1', DIM3_Q1: 'A1', DIM3_Q2: 'A1', DIM3_Q3: 'A1', DIM3_Q4: 'A1',
      DIM4_IMP: 'A4', DIM4_Q1: 'A2', DIM4_Q2: 'A2', DIM4_Q3: 'A1', DIM4_Q4: 'A2',
      DIM5_IMP: 'A3', DIM5_Q1: 'A1', DIM5_Q2: 'A1', DIM5_Q3: 'A1', DIM5_Q4: 'A1',
      DIM6_IMP: 'A2', DIM6_Q1: 'A1', DIM6_Q2: 'A1', DIM6_Q3: 'A1', DIM6_Q4: 'A1',
      DIM7_IMP: 'A3', DIM7_Q1: 'A2', DIM7_Q2: 'A1', DIM7_Q3: 'A2', DIM7_Q4: 'A1',
      DIM8_IMP: 'A2', DIM8_Q1: 'A2', DIM8_Q2: 'A1', DIM8_Q3: 'A2', DIM8_Q4: 'A1',
    }
  };

  const scores = computeScores(sample.answers);
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  Logger.log('=== TOP 10 MODULI ===');
  sorted.slice(0, 10).forEach(([id, score], i) => {
    const mod = SCORING_MATRIX.find(m => m.id === id);
    Logger.log(`${i+1}. ${id} — ${mod.label} [${mod.level}] = ${score.toFixed(3)}`);
  });
}
