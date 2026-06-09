# Setup — You.TA Questionario Diagnostico PMI

## Architettura
```
Sito Web (GitHub Pages) → Google Apps Script → Google Sheet
```

---

## PASSO 1 — Crea il Google Sheet

1. Vai su [sheets.google.com](https://sheets.google.com) → crea un nuovo foglio
2. Crea due schede (tab) in basso:
   - Rinomina **"Foglio1"** → `Risposte_Grezze`
   - Aggiungi una seconda scheda → `Bisogni_Formativi`
3. Copia l'**ID del foglio** dall'URL:
   ```
   https://docs.google.com/spreadsheets/d/[QUESTO_È_L_ID]/edit
   ```

---

## PASSO 2 — Configura Google Apps Script

1. Nel Google Sheet, vai su **Estensioni → Apps Script**
2. Si apre una nuova scheda con l'editor
3. Cancella tutto il contenuto e **incolla il contenuto del file `Code.gs`**
4. Sostituisci `INSERISCI_QUI_ID_GOOGLE_SHEET` con l'ID copiato al Passo 1
5. **Salva** il progetto (Ctrl+S)
6. Esegui una volta la funzione `setupHeaders` per creare le intestazioni:
   - Seleziona `setupHeaders` dal menu a tendina
   - Clicca ▶ Esegui
   - Autorizza l'accesso quando richiesto

---

## PASSO 3 — Deploy come Web App

1. In Apps Script, clicca **Distribuisci → Nuova distribuzione**
2. Tipo: **App Web**
3. Impostazioni:
   - **Esegui come**: Me (il tuo account Google)
   - **Chi può accedere**: **Chiunque**
4. Clicca **Distribuisci**
5. **Copia l'URL** della Web App (sarà qualcosa come `https://script.google.com/macros/s/ABCDEF.../exec`)

---

## PASSO 4 — Configura il sito web

1. Apri il file `js/questionnaire.js`
2. Trova la riga:
   ```javascript
   const APPS_SCRIPT_URL = 'INSERISCI_QUI_URL_APPS_SCRIPT';
   ```
3. Sostituisci con l'URL copiato al Passo 3

---

## PASSO 5 — Pubblica su GitHub Pages (gratis)

1. Crea un account su [github.com](https://github.com) (se non ce l'hai)
2. Crea un nuovo repository (es. `you-ta-questionario`)
3. Carica tutti i file della cartella `you-ta-questionario/`
4. Vai su **Settings → Pages**
5. Source: **Deploy from branch** → `main` → `/root`
6. Il sito sarà disponibile su: `https://[tuo-username].github.io/you-ta-questionario/`

---

## TEST

### Test locale (prima di pubblicare)
1. Apri `index.html` direttamente nel browser (doppio click)
2. Naviga fino all'invio finale
3. Controlla che la riga appaia nel Google Sheet

### Test Apps Script
1. In Apps Script, seleziona la funzione `testWithSampleData`
2. Clicca ▶ Esegui
3. Vai su **Visualizza → Log** per vedere i top 10 moduli calcolati

---

## STRUTTURA FILE

```
you-ta-questionario/
├── index.html          → Home page
├── questionario.html   → Questionario multi-step
├── grazie.html         → Pagina conferma invio
├── Code.gs             → Google Apps Script (NON va sul sito)
├── css/
│   └── style.css       → Stile grafico
└── js/
    ├── questions-data.js   → Dati delle 40 domande
    └── questionnaire.js    → Logica UI + invio
```

**Nota**: `Code.gs` va incollato SOLO in Apps Script, NON caricato su GitHub.

---

## VISUALIZZARE I DATI

### Dal Google Sheet
- Apri il Google Sheet → `Bisogni_Formativi` per vedere gli score
- Usa **Dati → Filtri** per filtrare per settore o periodo
- **File → Scarica → Microsoft Excel (.xlsx)** per esportare

### Ordinare per modulo più richiesto
In `Bisogni_Formativi`, clicca sull'intestazione di un modulo (es. `PER.01`) → ordina dalla Z alla A per vedere le aziende con il punteggio più alto su quel modulo.

---

## NOTE TECNICHE

- **CORS**: Apps Script accetta POST da qualsiasi origine → nessun problema
- **Rate limit**: 20.000 esecuzioni/giorno → sufficiente per qualsiasi uso normale
- **Sicurezza**: Il foglio Google è privato. L'URL dell'Apps Script è "pubblico" ma chiunque può solo INSERIRE dati, non leggerli
- **Persistenza**: Le risposte si salvano in `localStorage` durante la compilazione → se l'utente chiude il browser e riapre la stessa URL, riprende da dove era rimasto
