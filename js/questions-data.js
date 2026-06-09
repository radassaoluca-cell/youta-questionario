// DATI QUESTIONARIO - DocA_Questionario.docx
// 8 Dimensioni × 5 domande (1 importanza + 4 diagnostiche) = 40 domande

const DIMENSIONS = [
  {
    id: "DIM1",
    nome: "Persone — Attrarre, Sviluppare e Trattenere",
    tipo: "INTERNA",
    descrizione: "Trovare le persone giuste, farle crescere e convincerle a restare è diventata una delle sfide più concrete per le PMI italiane. Il mercato del lavoro è cambiato: i candidati hanno più scelte, le aspettative sono diverse e perdere una persona chiave oggi può costare mesi di operatività ridotta.",
    importanza: {
      testo: "Quanto consideri strategico per la tua azienda migliorare la capacità di attrarre, sviluppare e trattenere le persone nei prossimi 2-3 anni?",
      opzioni: {
        A1: "Non è una priorità per noi in questo momento",
        A2: "È un tema rilevante ma non urgente",
        A3: "È importante e ci stiamo pensando",
        A4: "È una priorità strategica per noi"
      }
    },
    domande: [
      {
        id: "Q1",
        testo: "Quando pensate a come trovare nuove persone da inserire in azienda, quale affermazione descrive meglio la vostra situazione?",
        opzioni: {
          A1: "Assumiamo quando è urgente, principalmente tramite passaparola, senza un processo definito",
          A2: "Abbiamo qualche canale abituale ma non abbiamo un vero metodo per valutare i candidati",
          A3: "Abbiamo un processo di selezione strutturato e sappiamo dove e come cercare le persone che ci servono",
          A4: "Gestiamo il recruiting con strumenti e dati, misuriamo i risultati e confrontiamo le nostre pratiche con il mercato"
        }
      },
      {
        id: "Q2",
        testo: "Rispetto allo sviluppo professionale dei vostri collaboratori, quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Non abbiamo un approccio strutturato — le persone crescono se vogliono e se trovano il modo",
          A2: "Quando qualcuno chiede formazione lo valutiamo, ma non è qualcosa che proponiamo noi",
          A3: "Abbiamo conversazioni regolari con i collaboratori sui loro obiettivi e investiamo in modo deliberato nella loro crescita",
          A4: "Abbiamo un sistema di valutazione e sviluppo con percorsi definiti, collegato agli obiettivi aziendali e misurato nel tempo"
        }
      },
      {
        id: "Q3",
        testo: "Riguardo al trattenere le persone di valore, quale affermazione si avvicina di più alla vostra realtà?",
        opzioni: {
          A1: "Se qualcuno vuole andarsene non c'è molto che possiamo fare — lo scopriamo quando ci dà le dimissioni",
          A2: "Cerchiamo di accontentare le persone quando manifestano insoddisfazione, ma interveniamo dopo che il problema è già emerso",
          A3: "Raccogliamo feedback dai collaboratori e abbiamo iniziative specifiche per fidelizzare le persone chiave",
          A4: "Monitoriamo indicatori come turnover e soddisfazione, confrontiamo i dati nel tempo e adattiamo le politiche ai risultati"
        }
      },
      {
        id: "Q4",
        testo: "Quando una persona importante lascia l'azienda, cosa succede normalmente?",
        opzioni: {
          A1: "Creiamo un problema operativo serio — spesso perdiamo anche parte delle conoscenze che quella persona aveva",
          A2: "Gestiamo l'uscita ma ci costa tempo e fatica — qualcosa si perde e ci vogliono mesi per tornare alla normalità",
          A3: "Abbiamo un processo di passaggio di consegne e sappiamo normalmente come coprire il ruolo",
          A4: "Le uscite sono gestite in modo pianificato — le competenze critiche sono documentate e i ruoli chiave hanno un piano di copertura"
        }
      }
    ]
  },
  {
    id: "DIM2",
    nome: "Trasformazione Digitale e Intelligenza Artificiale",
    tipo: "ESTERNA",
    descrizione: "Il digitale non è più una scelta opzionale per le PMI: è il modo in cui i clienti vi cercano, come i fornitori vi chiedono di comunicare, e come i vostri concorrenti stanno diventando più veloci ed efficienti. Non si tratta di comprare tecnologia — si tratta di cambiare il modo in cui lavorate.",
    importanza: {
      testo: "Quanto consideri strategico per la tua azienda accelerare la trasformazione digitale e esplorare l'uso dell'intelligenza artificiale nei prossimi 2-3 anni?",
      opzioni: {
        A1: "Non è una priorità per noi in questo momento",
        A2: "È un tema rilevante ma non urgente",
        A3: "È importante e ci stiamo pensando",
        A4: "È una priorità strategica per noi"
      }
    },
    domande: [
      {
        id: "Q1",
        testo: "Rispetto agli strumenti digitali che usate per gestire il lavoro quotidiano, quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Lavoriamo ancora molto su carta o con email e telefono — non abbiamo un sistema digitale che tenga traccia di quello che succede",
          A2: "Usiamo qualche strumento digitale ma sono scollegati tra loro — le informazioni si perdono o vanno reinserite a mano",
          A3: "I processi principali sono digitalizzati e i sistemi comunicano tra loro — le informazioni sono accessibili a chi ne ha bisogno",
          A4: "Abbiamo un'architettura digitale integrata con KPI monitorati in tempo reale e la capacità di aggiornarci quando il mercato cambia"
        }
      },
      {
        id: "Q2",
        testo: "Quando dovete prendere una decisione importante — un investimento, un cambiamento di processo, una scelta commerciale — come ci arrivate?",
        opzioni: {
          A1: "Principalmente per esperienza e intuizione — non abbiamo dati strutturati a cui appoggiarci",
          A2: "Guardiamo qualche numero ma non in modo sistematico — spesso decidiamo prima e cerchiamo conferme dopo",
          A3: "Le decisioni rilevanti sono supportate da dati che raccogliamo e analizziamo, anche se non sempre in modo rapido",
          A4: "Abbiamo cruscotti e indicatori aggiornati che alimentano regolarmente le nostre decisioni strategiche e operative"
        }
      },
      {
        id: "Q3",
        testo: "Rispetto all'intelligenza artificiale e agli strumenti AI disponibili oggi, quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Non l'abbiamo mai usata — o ne abbiamo sentito parlare ma non sappiamo da dove iniziare",
          A2: "Qualcuno in azienda ci ha provato in modo informale ma non è diventato parte del lavoro normale",
          A3: "Abbiamo integrato qualche strumento AI in modo deliberato in almeno un'area e lo usiamo regolarmente",
          A4: "L'AI è parte strutturale del nostro modo di lavorare in più aree e valutiamo continuamente nuove applicazioni"
        }
      },
      {
        id: "Q4",
        testo: "Quando introducete un nuovo strumento digitale in azienda, come va normalmente?",
        opzioni: {
          A1: "Spesso non decolla — le persone continuano a fare come prima e lo strumento viene abbandonato dopo poco",
          A2: "Qualcuno lo adotta ma altri no — dipende dalla buona volontà delle singole persone più che da un processo guidato",
          A3: "Affianchiamo l'introduzione di nuovi strumenti con formazione e seguiamo l'adozione nel tempo",
          A4: "Abbiamo un metodo rodato: pianificazione, formazione, misurazione dell'adozione e aggiustamenti"
        }
      }
    ]
  },
  {
    id: "DIM3",
    nome: "Sostenibilità e Responsabilità ESG",
    tipo: "ESTERNA",
    descrizione: "Sostenibilità non significa solo pannelli solari o raccolta differenziata. Significa come la vostra azienda impatta sull'ambiente, come tratta le persone che ci lavorano, e come dimostra tutto questo a clienti, banche e partner che oggi lo chiedono sempre più esplicitamente.",
    importanza: {
      testo: "Quanto consideri strategico per la tua azienda sviluppare una gestione strutturata della sostenibilità e degli aspetti ESG nei prossimi 2-3 anni?",
      opzioni: {
        A1: "Non è una priorità per noi in questo momento",
        A2: "È un tema rilevante ma non urgente",
        A3: "È importante e ci stiamo pensando",
        A4: "È una priorità strategica per noi"
      }
    },
    domande: [
      {
        id: "Q1",
        testo: "Rispetto alla conoscenza dei requisiti di sostenibilità che clienti, banche e normative vi stanno chiedendo, quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Non sappiamo bene cosa ci viene chiesto — sentiamo parlare di ESG ma non abbiamo ancora capito cosa significa per noi",
          A2: "Sappiamo che il tema esiste e abbiamo ricevuto qualche richiesta, ma non abbiamo una visione chiara di cosa fare",
          A3: "Conosciamo i requisiti principali che ci riguardano e sappiamo come rispondere quando clienti o banche ce li chiedono",
          A4: "Monitoriamo l'evoluzione normativa e anticipiamo i requisiti prima che diventino obbligatori"
        }
      },
      {
        id: "Q2",
        testo: "Riguardo alla misurazione del vostro impatto ambientale — consumi energetici, emissioni, rifiuti — quale affermazione si avvicina di più alla vostra realtà?",
        opzioni: {
          A1: "Non misuriamo nulla in modo sistematico — sappiamo approssimativamente quanto spendiamo in energia ma non molto di più",
          A2: "Raccogliamo qualche dato ma in modo discontinuo e non strutturato — non siamo in grado di produrre una rendicontazione",
          A3: "Raccogliamo dati ambientali in modo regolare, abbiamo definito obiettivi di riduzione e sappiamo come rendicontarli",
          A4: "Abbiamo un sistema di misurazione integrato con target scientifici e rendicontiamo secondo standard riconosciuti"
        }
      },
      {
        id: "Q3",
        testo: "Rispetto alla dimensione sociale della sostenibilità — benessere delle persone, parità, diversità — quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Non è un tema che gestiamo in modo esplicito — rispettiamo la legge ma non andiamo oltre",
          A2: "Ci preoccupiamo del benessere delle persone ma in modo informale — non abbiamo policy né misuriamo nulla",
          A3: "Abbiamo iniziative concrete sul benessere organizzativo e sulla parità, e le comunichiamo internamente",
          A4: "Gli indicatori sociali fanno parte del nostro sistema di gestione, li misuriamo nel tempo e li rendicontiamo"
        }
      },
      {
        id: "Q4",
        testo: "Quando si tratta di comunicare la vostra sostenibilità a clienti, banche o partner, come vi comportate?",
        opzioni: {
          A1: "Non la comunichiamo — non sappiamo bene cosa dire e non abbiamo dati a supporto",
          A2: "Lo menzioniamo quando ce lo chiedono ma non abbiamo documentazione strutturata né un messaggio chiaro",
          A3: "Abbiamo materiali e dati pronti per rispondere alle richieste ESG di clienti e banche",
          A4: "La sostenibilità è parte attiva della nostra proposta di valore — la comunichiamo proattivamente come leva competitiva"
        }
      }
    ]
  },
  {
    id: "DIM4",
    nome: "Sviluppo Commerciale e Marketing Digitale",
    tipo: "ESTERNA",
    descrizione: "Molte PMI eccellono in quello che producono o erogano, ma faticano a farlo sapere al mercato. I clienti storici reggono il fatturato, il passaparola funziona ancora, ma non basta più. I concorrenti sono più visibili online e i canali digitali hanno cambiato come le aziende si presentano e vendono.",
    importanza: {
      testo: "Quanto consideri strategico per la tua azienda rafforzare le capacità commerciali e la presenza digitale nei prossimi 2-3 anni?",
      opzioni: {
        A1: "Non è una priorità per noi in questo momento",
        A2: "È un tema rilevante ma non urgente",
        A3: "È importante e ci stiamo pensando",
        A4: "È una priorità strategica per noi"
      }
    },
    domande: [
      {
        id: "Q1",
        testo: "Rispetto a come acquisite normalmente nuovi clienti, quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Quasi tutto arriva da passaparola o da clienti storici — non abbiamo un approccio attivo per trovare nuovi clienti",
          A2: "Ogni tanto facciamo qualcosa — una fiera, qualche post, una email — ma senza una logica continuativa né risultati misurati",
          A3: "Abbiamo canali commerciali definiti che gestiamo attivamente — sappiamo da dove arrivano i clienti e lavoriamo per svilupparli",
          A4: "Il nostro sviluppo commerciale è un processo strutturato con obiettivi, budget, canali integrati e misurazione continua"
        }
      },
      {
        id: "Q2",
        testo: "Riguardo alla vostra presenza online — sito, social, visibilità su Google — quale affermazione si avvicina di più alla vostra realtà?",
        opzioni: {
          A1: "Abbiamo qualcosa online ma non lo curiamo — il sito è vecchio o la pagina social non viene aggiornata da mesi",
          A2: "Pubblichiamo ogni tanto e aggiorniamo il sito quando ci ricordiamo, ma non c'è una strategia né misuriamo se funziona",
          A3: "La nostra presenza online è gestita con continuità — sappiamo cosa comunichiamo, a chi, e controlliamo periodicamente i risultati",
          A4: "La presenza digitale è un asset strategico — ottimizziamo i canali, investiamo in advertising e misuriamo il ritorno"
        }
      },
      {
        id: "Q3",
        testo: "Quando parlate con un potenziale cliente, quanto siete in grado di spiegare chiaramente perché scegliere voi rispetto a un concorrente?",
        opzioni: {
          A1: "Lo diciamo a parole quando ce lo chiedono, ma non è qualcosa di scritto o strutturato — dipende da chi parla con il cliente",
          A2: "Abbiamo un'idea di quello che ci differenzia ma non è formalizzata — ogni commerciale o il titolare lo spiega a modo suo",
          A3: "Abbiamo una proposta di valore chiara e condivisa, documentata e comunicata in modo coerente da tutta l'azienda",
          A4: "La nostra proposta di valore è costruita su dati di mercato, aggiornata periodicamente e differenziata per segmento"
        }
      },
      {
        id: "Q4",
        testo: "Rispetto alla gestione dei clienti esistenti — fidelizzazione, sviluppo del portafoglio, prevenzione delle uscite — quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Serviamo i clienti quando ci contattano — non abbiamo un approccio proattivo per coltivare le relazioni esistenti",
          A2: "Teniamo i rapporti con i clienti principali ma in modo informale — dipende dalle relazioni personali più che da un processo",
          A3: "Abbiamo un sistema per seguire i clienti attivi e interveniamo prima che un problema diventi un'uscita",
          A4: "Gestiamo il portafoglio clienti con segmentazione, KPI di fidelizzazione e strategie differenziate per nuovi, esistenti e a rischio"
        }
      }
    ]
  },
  {
    id: "DIM5",
    nome: "Gestione della Conoscenza e Continuità Operativa",
    tipo: "INTERNA",
    descrizione: "In molte PMI le competenze più importanti vivono nelle teste delle persone — il tecnico che sa come funziona quella macchina, il commerciale che conosce i clienti storici. Finché queste persone ci sono, tutto funziona. Quando se ne vanno, l'azienda scopre di non avere nulla di scritto.",
    importanza: {
      testo: "Quanto consideri strategico per la tua azienda strutturare meglio la gestione della conoscenza e garantire la continuità operativa nei prossimi 2-3 anni?",
      opzioni: {
        A1: "Non è una priorità per noi in questo momento",
        A2: "È un tema rilevante ma non urgente",
        A3: "È importante e ci stiamo pensando",
        A4: "È una priorità strategica per noi"
      }
    },
    domande: [
      {
        id: "Q1",
        testo: "Rispetto alla documentazione dei processi operativi della vostra azienda, quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Non abbiamo quasi nulla di scritto — i processi si tramandano a voce o li sa fare solo chi li ha sempre fatti",
          A2: "Qualcosa è scritto ma in modo disorganizzato — documenti sparsi, non aggiornati, che pochi sanno dove trovare",
          A3: "I processi principali sono documentati in modo accessibile — un nuovo arrivato riesce a seguirli senza dover chiedere a qualcuno ogni volta",
          A4: "Abbiamo un sistema strutturato di gestione della conoscenza, aggiornato quando i processi cambiano e accessibile digitalmente"
        }
      },
      {
        id: "Q2",
        testo: "Se una delle vostre persone più esperte lasciasse l'azienda domani, cosa succederebbe?",
        opzioni: {
          A1: "Creerebbe un problema serio — perderemmo competenze che faremmo fatica a ricostruire e probabilmente anche alcuni clienti o fornitori",
          A2: "Gestiremmo l'emergenza ma con fatica — qualcosa andrebbe perso e ci vorrebbero mesi per tornare alla normalità",
          A3: "Avremmo difficoltà ma sapremmo come coprire il ruolo — le competenze critiche sono in parte documentate",
          A4: "Siamo strutturati per gestire le uscite senza crisi — i ruoli chiave hanno piani di successione e le competenze non dipendono da una sola persona"
        }
      },
      {
        id: "Q3",
        testo: "Riguardo al modo in cui le persone nuove imparano a lavorare nella vostra azienda, quale affermazione si avvicina di più alla vostra realtà?",
        opzioni: {
          A1: "Si arrangiano — guardano come fanno gli altri e imparano per tentativi, senza un percorso strutturato",
          A2: "Qualcuno li affianca per un periodo ma non c'è un vero piano — dipende dalla disponibilità di chi li segue",
          A3: "Abbiamo un percorso di inserimento definito, con materiali e riferimenti chiari, che accorcia i tempi per diventare operativi",
          A4: "L'onboarding è strutturato, misurato e migliorato nel tempo — sappiamo quanto ci vuole per raggiungere piena autonomia"
        }
      },
      {
        id: "Q4",
        testo: "Rispetto alla condivisione delle competenze tra le persone in azienda, quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Ognuno sa quello che sa — non c'è una cultura della condivisione e chi ha competenze rare tende a tenerle per sé",
          A2: "Le persone si aiutano quando serve ma in modo spontaneo — non ci sono momenti o strumenti dedicati alla condivisione",
          A3: "Abbiamo momenti strutturati per condividere competenze — formazione interna, affiancamenti programmati, documentazione condivisa",
          A4: "La condivisione della conoscenza è parte della cultura aziendale — è incentivata, misurata e i responsabili hanno un ruolo formale"
        }
      }
    ]
  },
  {
    id: "DIM6",
    nome: "Gestione Finanziaria e Accesso alle Risorse",
    tipo: "ESTERNA",
    descrizione: "Molti imprenditori sono bravissimi nel loro mestiere ma si sentono a disagio con i numeri finanziari. Gestire bene la finanza aziendale non significa diventare ragionieri — significa capire dove si guadagna e dove si perde, anticipare i momenti in cui manca liquidità, sapere come accedere alle risorse pubbliche.",
    importanza: {
      testo: "Quanto consideri strategico per la tua azienda migliorare la gestione finanziaria e la capacità di accedere a risorse e incentivi nei prossimi 2-3 anni?",
      opzioni: {
        A1: "Non è una priorità per noi in questo momento",
        A2: "È un tema rilevante ma non urgente",
        A3: "È importante e ci stiamo pensando",
        A4: "È una priorità strategica per noi"
      }
    },
    domande: [
      {
        id: "Q1",
        testo: "Rispetto alla comprensione dei numeri della vostra azienda — margini, liquidità, costi fissi — quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Guardiamo principalmente il conto corrente — non abbiamo una lettura regolare e strutturata dei dati economici e finanziari",
          A2: "Conosciamo il fatturato e qualche dato di base, ma non sappiamo con precisione dove guadagniamo, dove perdiamo e quando rischiamo di restare senza liquidità",
          A3: "Monitoriamo regolarmente i principali indicatori — margini per prodotto, flusso di cassa, costi fissi — e usiamo questi dati per prendere decisioni",
          A4: "Abbiamo un sistema di controllo di gestione con KPI aggiornati, scenari previsionali e la capacità di simulare l'impatto delle decisioni"
        }
      },
      {
        id: "Q2",
        testo: "Riguardo al rapporto con le banche e all'accesso al credito, quale affermazione si avvicina di più alla vostra realtà?",
        opzioni: {
          A1: "Andiamo in banca quando abbiamo bisogno — non conosciamo il nostro rating e non sappiamo su cosa si basano le loro valutazioni",
          A2: "Abbiamo un istituto di riferimento con cui lavoriamo, ma il rapporto è principalmente reattivo — non gestiamo proattivamente la nostra posizione",
          A3: "Conosciamo il nostro rating bancario, sappiamo cosa lo influenza e gestiamo il rapporto con più istituti in modo consapevole",
          A4: "Il rapporto con il sistema bancario è parte della nostra strategia finanziaria — monitoriamo il rating e negoziamo le condizioni da una posizione di forza"
        }
      },
      {
        id: "Q3",
        testo: "Rispetto agli incentivi pubblici disponibili — crediti d'imposta, bandi regionali, fondi europei, finanza agevolata — quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Non li conosciamo bene — ogni tanto sentiamo che esiste qualcosa ma non sappiamo come funziona né se ne abbiamo diritto",
          A2: "Li abbiamo usati qualche volta quando ce li ha segnalati il commercialista, ma non li monitoriamo in modo sistematico",
          A3: "Teniamo d'occhio le opportunità rilevanti per la nostra attività e abbiamo le competenze per valutare e accedere agli strumenti principali",
          A4: "Gli incentivi pubblici sono parte della nostra pianificazione finanziaria — li anticipiamo e li integriamo nelle decisioni di investimento"
        }
      },
      {
        id: "Q4",
        testo: "Quando dovete fare un investimento importante, come valutate normalmente se vale la pena farlo?",
        opzioni: {
          A1: "Lo decidiamo principalmente per intuizione o necessità — non facciamo un'analisi strutturata del ritorno atteso",
          A2: "Ragioniamo su costi e benefici ma in modo approssimativo — non abbiamo un metodo strutturato né costruiamo scenari alternativi",
          A3: "Valutiamo gli investimenti con un'analisi del ritorno atteso, consideriamo le alternative e il tempo di recupero prima di decidere",
          A4: "Le decisioni di investimento seguono un processo definito con analisi scenari, simulazioni finanziarie e criteri chiari di approvazione"
        }
      }
    ]
  },
  {
    id: "DIM7",
    nome: "Organizzazione e Guida delle Persone",
    tipo: "INTERNA",
    descrizione: "Un'azienda che funziona bene non dipende solo dalle competenze tecniche delle persone che ci lavorano — dipende da quanto quelle persone sono guidate, coordinate e motivate a dare il meglio. Questa sezione esplora quanto la vostra azienda ha sviluppato una capacità strutturata di guidare le persone.",
    importanza: {
      testo: "Quanto consideri strategico per la tua azienda sviluppare la capacità interna di guidare, coordinare e motivare le persone nei prossimi 2-3 anni?",
      opzioni: {
        A1: "Non è una priorità per noi in questo momento",
        A2: "È un tema rilevante ma non urgente",
        A3: "È importante e ci stiamo pensando",
        A4: "È una priorità strategica per noi"
      }
    },
    domande: [
      {
        id: "Q1",
        testo: "Rispetto a come vengono prese le decisioni operative quotidiane nella vostra azienda, quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "La maggior parte delle decisioni — anche quelle piccole — aspetta che qualcuno con autorità le approvi. Senza quel passaggio le cose si bloccano",
          A2: "Alcune decisioni vengono prese autonomamente, altre no — dipende dalla persona e dalla situazione, non c'è una logica chiara",
          A3: "È abbastanza chiaro chi può decidere cosa — le persone sanno fino a dove possono arrivare senza chiedere e di solito lo rispettano",
          A4: "L'autonomia decisionale è distribuita in modo strutturato — ruoli e responsabilità sono definiti, le persone decidono nel loro perimetro e rendono conto dei risultati"
        }
      },
      {
        id: "Q2",
        testo: "Riguardo ai responsabili intermedi — capi reparto, team leader, coordinatori — quale affermazione si avvicina di più alla vostra realtà?",
        opzioni: {
          A1: "Non abbiamo figure intermedie strutturate — o non esistono o esistono solo sulla carta ma in pratica tutto passa da chi è al vertice",
          A2: "Abbiamo qualcuno che coordina i team ma il suo ruolo è soprattutto operativo — gestisce il lavoro quotidiano ma non guida davvero le persone",
          A3: "I nostri responsabili gestiscono i loro team in modo abbastanza autonomo — sanno motivare, risolvere i problemi e portare avanti gli obiettivi",
          A4: "I responsabili intermedi sono una risorsa chiave — sono stati formati per il loro ruolo, vengono supportati e i loro team ottengono risultati misurabili"
        }
      },
      {
        id: "Q3",
        testo: "Rispetto a come circolano le informazioni importanti all'interno della vostra azienda, quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Le informazioni circolano in modo informale e spesso incompleto — le persone scoprono le cose per caso o quando è già tardi",
          A2: "Ci sono momenti di comunicazione ma non sono strutturati — una riunione ogni tanto, qualche email, non un flusso regolare e affidabile",
          A3: "Le informazioni rilevanti arrivano alle persone che ne hanno bisogno con una certa regolarità — abbiamo momenti e canali definiti",
          A4: "La comunicazione interna è un processo gestito — sappiamo cosa comunicare, a chi, quando e come, e verifichiamo che le informazioni siano recepite"
        }
      },
      {
        id: "Q4",
        testo: "Riguardo al feedback che le persone ricevono sul loro lavoro, quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Il feedback arriva principalmente quando c'è un problema — le persone sanno quando qualcosa non va ma raramente ricevono un riscontro strutturato",
          A2: "Qualcuno dà feedback in modo spontaneo ma non è una pratica diffusa e regolare — dipende dalla persona e dal rapporto personale",
          A3: "Abbiamo momenti dedicati al confronto con i collaboratori sul loro lavoro e sui loro obiettivi — non sempre sistematici ma presenti",
          A4: "Il feedback è parte del nostro modo di lavorare — avviene regolarmente, in modo strutturato, ed è collegato a obiettivi chiari e misurabili"
        }
      }
    ]
  },
  {
    id: "DIM8",
    nome: "Energia Aziendale e Capacità di Cambiamento",
    tipo: "INTERNA",
    descrizione: "Ci sono aziende dove le persone fanno il loro lavoro e tornano a casa. E ci sono aziende dove le persone si accorgono da sole quando qualcosa non va, propongono soluzioni, si aiutano senza che nessuno glielo chieda. Questa sezione esplora quanto le persone danno il meglio e quanto l'organizzazione riesce ad adattarsi.",
    importanza: {
      testo: "Quanto pensi che migliorare l'energia e la coesione interna della tua azienda possa fare la differenza sui risultati nei prossimi 2-3 anni?",
      opzioni: {
        A1: "Non è una priorità per noi in questo momento",
        A2: "È un tema rilevante ma non urgente",
        A3: "È importante e ci stiamo pensando",
        A4: "È una priorità strategica per noi"
      }
    },
    domande: [
      {
        id: "Q1",
        testo: "Quando in azienda c'è da fare qualcosa che non rientra strettamente nel compito di nessuno, cosa succede normalmente?",
        opzioni: {
          A1: "Di solito aspettiamo che qualcuno decida cosa fare — se non viene assegnato esplicitamente il problema resta lì",
          A2: "Qualcuno interviene ma non è scontato — dipende dalla persona e dal momento, non c'è una reazione prevedibile",
          A3: "Le persone di solito si muovono senza aspettare istruzioni — c'è un senso di responsabilità condivisa anche su quello che non è scritto",
          A4: "L'iniziativa spontanea è parte del nostro modo di lavorare — le persone non aspettano di essere chiamate e sanno come coordinarsi anche in situazioni nuove"
        }
      },
      {
        id: "Q2",
        testo: "Quando introducete qualcosa di nuovo in azienda — un modo diverso di lavorare, uno strumento nuovo, una procedura che cambia — come va normalmente?",
        opzioni: {
          A1: "Faticoso — le persone continuano a fare come prima e il cambiamento rimane sulla carta più che nella realtà",
          A2: "Si fa ma richiede più energie del previsto — qualcuno si adatta, qualcuno resiste e alla fine il risultato è a metà",
          A3: "Con la giusta comunicazione le persone seguono — spiegare il perché aiuta molto e di solito il cambiamento si consolida",
          A4: "Siamo abbastanza bravi a cambiare — abbiamo imparato come accompagnare le novità e le persone le accettano come parte normale del lavoro"
        }
      },
      {
        id: "Q3",
        testo: "Rispetto all'atmosfera quotidiana in azienda — come ci si tratta, come si affrontano le giornate difficili, quanto le persone si aiutano — quale affermazione vi descrive meglio?",
        opzioni: {
          A1: "Ognuno pensa al suo — i rapporti sono corretti ma non c'è molta collaborazione spontanea né sostegno reciproco nelle giornate difficili",
          A2: "Dipende molto dai gruppi e dalle persone — in alcuni reparti l'atmosfera è buona, in altri meno",
          A3: "In generale l'aria è buona — le persone si rispettano, si aiutano quando serve e i momenti difficili vengono affrontati insieme",
          A4: "L'atmosfera di lavoro è qualcosa a cui teniamo attivamente — ci sono momenti e pratiche dedicate a mantenerla e le persone lo percepiscono"
        }
      },
      {
        id: "Q4",
        testo: "Quando le cose non vanno come previsto — un risultato deludente, un errore, un momento di crisi — come reagisce normalmente la vostra azienda?",
        opzioni: {
          A1: "Si cerca di andare avanti e non pensarci — gli errori non vengono analizzati e si tende a non parlarne apertamente",
          A2: "Si gestisce l'emergenza ma senza troppa riflessione — si risolve il problema immediato e si riparte senza cambiare nulla di strutturale",
          A3: "Di solito ci fermiamo a capire cosa è andato storto — non sempre in modo formalizzato ma c'è una tendenza a imparare dagli errori",
          A4: "Gli imprevisti e gli errori sono occasioni di miglioramento — abbiamo un modo per analizzarli, condividere le lezioni e evitare che si ripetano"
        }
      }
    ]
  }
];

// Moltiplicatori importanza percepita
const IMP_MULTIPLIERS = { A1: 0.25, A2: 0.50, A3: 0.75, A4: 1.00 };

// Etichette stadi
const STADI = {
  A1: "Subisce",
  A2: "Riconosce",
  A3: "Presidia",
  A4: "Governa"
};
