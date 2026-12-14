window.VVT_FLASHCARDS = [
  // ── MODULO 1: CAPITOLO 1 ──────────────────────────────────────────────────
  {
    id: "c01-subset",
    module: 1,
    chapter: 1,
    chapterTitle: "Cap. 1 · Automi finiti e linguaggi regolari",
    type: "proof",
    title: "Costruzione per sottoinsiemi (NFA → DFA)",
    prompt: "Enuncia l'equivalenza NFA/DFA e dimostra la correttezza della Subset Construction.",
    hint: "Definisci gli stati del DFA come Q' = 2^Q e dimostra per induzione sulla lunghezza della parola w che δ̂'(S, w) = δ̂(S, w).",
    steps: [
      "Costruzione: dato N = (Q, Σ, Δ, Q₀, F), definisci D = (2^Q, Σ, δ', Q₀, F') con δ'(S, a) = ⋃_{q ∈ S} Δ(q, a) e F' = {S ⊆ Q | S ∩ F ≠ ∅}.",
      "Invariante induttivo su |w|: per ogni S ⊆ Q e w ∈ Σ*, δ̂'(S, w) = {q ∈ Q | ∃p ∈ S con p —w→ q in N}.",
      "Passo base (w = ε): δ̂'(S, ε) = S, che coincide con gli stati raggiungibili in 0 passi.",
      "Passo induttivo (w = ua): δ̂'(S, ua) = δ'(δ̂'(S, u), a) = ⋃_{p ∈ δ̂(S, u)} Δ(p, a) = δ̂(S, ua).",
      "Conclusione: w ∈ L(D) ⟺ δ̂'(Q₀, w) ∩ F ≠ ∅ ⟺ ∃q ∈ F raggiungibile da Q₀ con w ⟺ w ∈ L(N)."
    ],
    answer: "Complesso in spazio: fino a 2^|Q| stati nel caso peggiore (blow-up esponenziale, es. L_n = {w ∈ {0,1}* | il n-esimo simbolo dalla fine è 1}).",
    proofLabUrl: "/proofs/chapter-01/subset-construction.html"
  },

  // ── MODULO 1: CAPITOLO 2 ──────────────────────────────────────────────────
  {
    id: "c02-kleene",
    module: 1,
    chapter: 2,
    chapterTitle: "Cap. 2 · Linguaggi regolari e problemi decisionali",
    type: "proof",
    title: "Teorema di Kleene (Regex ⟺ NFA)",
    prompt: "Dimostra entrambe le direzioni del Teorema di Kleene: espressioni regolari ↔ automi a stati finiti.",
    hint: "Direzione (⇒): induzione strutturale con ε-NFA + rimozione ε. Direzione (⇐): linguaggi dei cammini intermedi R_{i,j}^k.",
    steps: [
      "(⇒) Regex → ε-NFA: induzione sulla struttura di E (∅, ε, a, E₁+E₂, E₁·E₂, E₁*) usando un ε-NFA normalizzato (un solo stato iniziale, un solo finale senza archi uscenti), poi ε-removal.",
      "(⇐) DFA → Regex: fissa un ordinamento Q = {q₁, …, q_n} e definisci R_{i,j}^k = parole che portano da q_i a q_j passando solo per stati intermedi in {q₁, …, q_k}.",
      "Base (k = 0): R_{i,j}^0 = {a ∈ Σ | δ(q_i, a) = q_j} (più ε se i = j).",
      "Ricorrenza: R_{i,j}^k = R_{i,j}^{k-1} ∪ R_{i,k}^{k-1} (R_{k,k}^{k-1})* R_{k,j}^{k-1}.",
      "Linguaggio finale: L(A) = ⋃_{q_j ∈ F} R_{1,j}^n (assumendo q₁ iniziale)."
    ],
    answer: "La ricorrenza R_{i,j}^k è la versione linguistica dell'algoritmo di Floyd-Warshall.",
    proofLabUrl: "/proofs/chapter-02/kleene-equivalence.html"
  },
  {
    id: "c02-myhill-nerode",
    module: 1,
    chapter: 2,
    chapterTitle: "Cap. 2 · Linguaggi regolari e problemi decisionali",
    type: "proof",
    title: "Teorema di Myhill–Nerode e minimalità",
    prompt: "Definisci ~_L e dimostra il Teorema di Myhill–Nerode (regolarità ⟺ indice finito + minimalità del quoziente).",
    hint: "Usa il raffinamento tra ~_A (equivalenza indotta da un DFA A) e ~_L: se δ̂(q₀, u) = δ̂(q₀, v) allora u ~_L v.",
    steps: [
      "Definizione: u ~_L v ⟺ ∀z ∈ Σ* (uz ∈ L ⟺ vz ∈ L). È un'equivalenza invariante a destra e compatibile con L (satura L).",
      "(⇒) Se L = L(A) per un DFA A: definisci u ~_A v ⟺ δ̂(q₀, u) = δ̂(q₀, v). Ha indice ≤ |Q| (finito) e raffina ~_L (u ~_A v ⇒ u ~_L v), quindi index(~_L) ≤ index(~_A) ≤ |Q|.",
      "(⇐) Se index(~_L) < ∞: costruisci il DFA quoziente A_L con stati {[u]_{~_L}}, stato iniziale [ε], δ([u], a) = [ua] (ben definita per invarianza a destra), F = {[u] | u ∈ L} (ben definito per compatibilità).",
      "Correttezza e minimalità: δ̂([ε], w) = [w] quindi L(A_L) = L; inoltre ogni altro DFA A per L ha |Q_A| ≥ index(~_A) ≥ index(~_L) = |Q_{A_L}| (unicità a meno di isomorfismo)."
    ],
    answer: "Dà un criterio necessario e sufficiente per la regolarità (utile per dimostrare che linguaggi come {a^n b^n} non sono regolari trovando infinite classi di ~_L).",
    proofLabUrl: "/proofs/chapter-02/myhill-nerode.html"
  },
  {
    id: "c02-decision-problems",
    module: 1,
    chapter: 2,
    chapterTitle: "Cap. 2 · Linguaggi regolari e problemi decisionali",
    type: "complexity",
    title: "Riduzioni tra problemi decisionali sui DFA/NFA",
    prompt: "Come si decidono Vuoto, Universalità, Inclusione ed Equivalenza per DFA e NFA? Qual è la differenza di complessità?",
    hint: "Riduci tutto al problema del vuoto usando complemento e prodotto; attento al costo del complemento per gli NFA!",
    steps: [
      "Vuoto (L(A) = ∅): raggiungibilità su grafo (BFS/DFS) dallo stato iniziale a F. Per Small Model Property, se L(A) ≠ ∅ esiste w con |w| < |Q|. Costo: O(|Q| + |Δ|) (NLOGSPACE).",
      "Universalità (L(A) = Σ*): riduci a vuoto del complemento L(A)^c = ∅.",
      "Inclusione (L(A) ⊆ L(B)): riduci a L(A) ∩ L(B)^c = ∅ (automa prodotto con il complemento di B).",
      "Equivalenza (L(A) = L(B)): doppia inclusione L(A) ⊆ L(B) e L(B) ⊆ L(A).",
      "Differenza DFA vs NFA: sui DFA il complemento è O(|Q|) (scambi F e Q\\F dopo completamento) ⇒ tutto in P / NLOGSPACE. Sugli NFA il complemento richiede determinizzazione (2^|Q|) ⇒ universalità/inclusione/equivalenza sono PSPACE-complete."
    ],
    answer: "La separazione di complessità tra DFA (PTIME) e NFA (PSPACE-complete per inclusione/universalità) nasce tutta dal costo del complemento.",
    proofLabUrl: "/proofs/chapter-02/small-model-property.html"
  },

  // ── MODULO 1: CAPITOLO 3 ──────────────────────────────────────────────────
  {
    id: "c03-buchi-closure",
    module: 1,
    chapter: 3,
    chapterTitle: "Cap. 3 · Automi su parole infinite",
    type: "proof",
    title: "Intersezione asincrona di Automi di Büchi (NBA)",
    prompt: "Perché per l'intersezione di due NBA non basta F₁ × F₂? Costruisci l'automa prodotto con bit di turno e dimostrane la correttezza.",
    hint: "Un run può visitare F₁ × Q₂ infinitamente spesso e Q₁ × F₂ infinitamente spesso senza mai visitare F₁ × F₂ simultaneamente. Serve un flag {1, 2}.",
    steps: [
      "Stati: Q = Q₁ × Q₂ × {1, 2}, iniziali Q₀ = Q₀¹ × Q₀² × {1}, accettanti F = F₁ × Q₂ × {1} (o equivalente su flag 2).",
      "Transizioni: la componente 1 evolve secondo Δ₁ e la 2 secondo Δ₂ sincronizzate sullo stesso simbolo a.",
      "Aggiornamento del flag i ∈ {1, 2}: se i = 1 e il nuovo stato q₁' ∈ F₁, passa a i' = 2 (altrimenti resta 1); se i = 2 e q₂' ∈ F₂, passa a i' = 1 (altrimenti resta 2).",
      "Correttezza (⇒): se un run visita F = F₁ × Q₂ × {1} i.o., allora il flag switcha 1 → 2 i.o., quindi anche 2 → 1 i.o. ⇒ visita sia F₁ che F₂ i.o.",
      "Correttezza (⇐): se entrambi i run visitano F₁ e F₂ i.o., ogni volta che il flag è 1 prima o poi incontra F₁ e passa a 2, e da 2 prima o poi incontra F₂ e torna a 1 ⇒ visita F i.o."
    ],
    answer: "L'unione invece è immediata (unione disgiunta degli NBA, senza flag).",
    proofLabUrl: "/proofs/chapter-03/omega-closure.html"
  },
  {
    id: "c03-buchi-emptiness",
    module: 1,
    chapter: 3,
    chapterTitle: "Cap. 3 · Automi su parole infinite",
    type: "proof",
    title: "Decidibilità del vuoto per Büchi e forma a lasso u·v^ω",
    prompt: "Dimostra che L(A) ≠ ∅ per un NBA A se e solo se esiste una parola ultimamente periodica u·v^ω ∈ L(A) (e quindi il vuoto è decidibile).",
    hint: "Usa il principio dei cassetti su uno stato q_f ∈ F visitato almeno due volte in un run accettante.",
    steps: [
      "(⇐) Se u·v^ω ∈ L(A) allora banalmente L(A) ≠ ∅.",
      "(⇒) Sia w ∈ L(A) con run accettante ρ. Poiché Inf(ρ) ∩ F ≠ ∅ e Q è finito, esiste q_f ∈ F che compare almeno due volte in ρ alle posizioni i < j.",
      "Sia u = w[0..i-1] e v = w[i..j-1] (|v| ≥ 1). Allora q₀ —u→ q_f e q_f —v→ q_f.",
      "Ripetendo il ciclo v da q_f si ottiene un run accettante per u·v^ω.",
      "Algoritmo di decisione: L(A) ≠ ∅ ⟺ esiste q_f ∈ F raggiungibile da Q₀ e raggiungibile da sé stesso con cammino non vuoto (SCC non banale raggiungibile contenente F). Decidibile in tempo lineare O(|Q| + |Δ|) (Tarjan) o NLOGSPACE."
    ],
    answer: "Corollario chiave: due linguaggi ω-regolari con le stesse parole ultimamente periodiche coincidono (se vale la chiusura per complemento).",
    proofLabUrl: "/proofs/chapter-03/buchi-emptiness.html"
  },
  {
    id: "c03-omega-regex",
    module: 1,
    chapter: 3,
    chapterTitle: "Cap. 3 · Automi su parole infinite",
    type: "proof",
    title: "Equivalenza NBA ↔ espressioni ω-regolari",
    prompt: "Dimostra che un linguaggio è ω-regolare (riconosciuto da NBA) se e solo se è unione finita ⋃ U_i · V_i^ω con U_i, V_i regolari.",
    hint: "(⇒) Decomponi i run accettanti in base allo stato f ∈ F visitato i.o.: L(A) = ⋃_{f ∈ F} L_{q₀,f} · (L_{f,f}^+)^ω.",
    steps: [
      "(⇐) Chiusura degli NBA per unione, concatenazione con linguaggio regolare a sinistra (U · L) e ω-potenza (V^ω per V ⊆ Σ+ regolare).",
      "(⇒) Dato NBA A = (Q, Σ, Δ, Q₀, F): per ogni coppia (p, q), sia L_{p,q} il linguaggio finito riconosciuto dall'NFA da p a q (e L_{f,f}^+ per cammini non vuoti).",
      "Ogni run accettante visita qualche f ∈ F infinite volte: si spezza in prefisso fino alla prima visita a f (in L_{q₀,f}) e infiniti blocchi non vuoti da f a f (in (L_{f,f}^+)^ω).",
      "Viceversa, ogni parola in L_{q₀,f} · (L_{f,f}^+)^ω ammette un run che passa per f infinite volte, quindi è in L(A)."
    ],
    answer: "Nota bene: nell'espressione U_i · V_i^ω bisogna fare attenzione che ε ∈ V_i non generi parole finite; si usa V_i \\ {ε} oppure V_i^+.",
    proofLabUrl: "/proofs/chapter-03/buchi-expression-equivalence.html"
  },

  // ── MODULO 1: CAPITOLO 4 ──────────────────────────────────────────────────
  {
    id: "c04-approx-A",
    module: 1,
    chapter: 4,
    chapterTitle: "Cap. 4 · Complementazione di linguaggi ω-regolari",
    type: "proof",
    title: "La relazione di congruenza ≈_A (matrici {0,1,2})",
    prompt: "Come è definita la relazione ≈_A nel teorema di complementazione di Büchi (via Ramsey) e perché ha indice finito?",
    hint: "A ogni parola finita u associ una matrice M(u): Q × Q → {0, 1, 2} che traccia raggiungibilità e visita di F.",
    steps: [
      "Per u ∈ Σ+, definisci M(u)[p, q] = 2 se esiste un cammino p —u→ q che visita F; = 1 se esiste un cammino p —u→ q ma nessuno visita F; = 0 se non esiste alcun cammino.",
      "Definizione: u ≈_A v ⟺ M(u) = M(v).",
      "Indice finito: esistono al più 3^{|Q|²} possibili matrici, quindi ≈_A ha indice finito.",
      "È una congruenza (invariante a sinistra e a destra): M(uv) è determinata univocamente da M(u) e M(v) tramite prodotto semianello ({0,1,2}, max, ·).",
      "Saturazione: se u_i ≈_A v_i per ogni blocco, allora w = u₁ u₂ … ∈ L(A) ⟺ v₁ v₂ … ∈ L(A) (sostituendo cammini con la stessa firma M)."
    ],
    answer: "Questa congruenza sostituisce la determinizzazione (che su NBA non basta!) per ottenere una partizione finita di Σ+ compatibile con L(A).",
    proofLabUrl: "/proofs/chapter-04/ramsey-decomposition.html"
  },
  {
    id: "c04-ramsey-buchi",
    module: 1,
    chapter: 4,
    chapterTitle: "Cap. 4 · Complementazione di linguaggi ω-regolari",
    type: "proof",
    title: "Teorema di complementazione di Büchi (via Ramsey)",
    prompt: "Enuncia il Lemma di decomposizione di Ramsey per ω-parole e mostra come produce il complemento di un NBA A.",
    hint: "Colora le coppie (i < j) di ℕ con la classe [w[i..j-1]]_{≈_A}. Per Ramsey infinito esiste un insieme monocromatico infinito.",
    steps: [
      "Colorazione: data w ∈ Σ^ω, colora ogni arco {i, j} (i < j) del grafo completo su ℕ con la classe di equivalenza [w[i..j-1]]_{≈_A}.",
      "Teorema di Ramsey infinito: poiché i colori sono finiti (indice di ≈_A finito), esiste una sottosequenza infinita i₀ < i₁ < i₂ < … tale che tutti i segmenti w[i_k..i_m-1] appartengono a una stessa classe C (idempotente: C·C = C).",
      "Quindi ogni ω-parola w appartiene ad almeno un linguaggio U · V^ω, dove U = [w[0..i₀-1]] e V = C sono classi regolari di ≈_A.",
      "Proprietà tutto-o-niente (saturazione): per ogni coppia (U, V) idempotente, o U·V^ω ⊆ L(A) oppure U·V^ω ∩ L(A) = ∅.",
      "Complemento: Σ^ω \\ L(A) = ⋃ { U · V^ω | (U, V) idempotente e U · V^ω ∩ L(A) = ∅ }, che è unione finita di linguaggi ω-regolari, quindi riconoscibile da un NBA."
    ],
    answer: "Conseguenza immediata: inclusione (L(A) ⊆ L(B)) ed equivalenza per NBA sono decidibili (anche se la costruzione via Ramsey ha blow-up 2^{O(n²)}).",
    proofLabUrl: "/proofs/chapter-04/buchi-complementation.html"
  },

  // ── MODULO 1: CAPITOLO 5 ──────────────────────────────────────────────────
  {
    id: "c05-attractor",
    module: 1,
    chapter: 5,
    chapterTitle: "Cap. 5 · Sintesi e giochi infiniti",
    type: "proof",
    title: "Correttezza dell'Attrattore (Reachability Games)",
    prompt: "Definisci l'attrattore Attr_0(T) in un'arena di gioco a due giocatori e dimostra che coincide con la regione vincente W_0(Reach(T)).",
    hint: "Costruzione per punto fisso monotono A₀ = T, A_{k+1} = A_k ∪ CPre_0(A_k). Dimostra separatamente A_k ⊆ W_0 e V \\ Attr_0(T) ⊆ W_1.",
    steps: [
      "Definizione iterativa: A₀ = T; A_{k+1} = A_k ∪ {v ∈ V₀ | ∃(v,v') ∈ E con v' ∈ A_k} ∪ {v ∈ V₁ | ∀(v,v') ∈ E, v' ∈ A_k}. Poiché V è finito, stabilizza in A* = Attr_0(T).",
      "(⊆) Per induzione su k, da ogni v ∈ A_k il Giocatore 0 ha una strategia posizionale σ che riduce strettamente il rango k (scegliendo un successore in A_{k-1} se v ∈ V₀, mentre da V₁ ogni mossa cade in A_{k-1}) fino a raggiungere T in ≤ k passi.",
      "(⊇ / Determinatezza) Sia U = V \\ Attr_0(T). Per definizione di punto fisso: da ogni v ∈ U ∩ V₀, TUTTI i successori restano in U; da ogni v ∈ U ∩ V₁, ESISTE almeno un successore in U.",
      "Quindi il Giocatore 1 ha una strategia posizionale τ per confinare per sempre la partita in U (che è disgiunto da T), vincendo l'obiettivo di sicurezza ¬Reach(T)."
    ],
    answer: "I giochi di raggiungibilità/sicurezza sono determinati con strategie posizionali (senza memoria) e risolvibili in tempo lineare O(|V| + |E|).",
    proofLabUrl: "/proofs/chapter-05/attractor-correctness.html"
  },
  {
    id: "c05-muller-lar",
    module: 1,
    chapter: 5,
    chapterTitle: "Cap. 5 · Sintesi e giochi infiniti",
    type: "proof",
    title: "Giochi di Muller, LAR e riduzione a Parity Games",
    prompt: "Perché i giochi di Muller richiedono memoria finita (non sono posizionali)? Come funziona il Latest Appearance Record (LAR) per ridurli a giochi di parità?",
    hint: "Il LAR mantiene una permutazione degli stati ordinata per ultima visita più un indice h (hit position) che indica fin dove la permutazione è cambiata.",
    steps: [
      "Controesempio alla posizionalità: con condizione di Muller F = {{q₁, q₂}}, da q₀ il Giocatore 0 deve alternare q₁ e q₂ per sempre, quindi serve almeno 1 bit di memoria.",
      "Definizione LAR: stato ausiliario (π, h) dove π = (v₁, …, v_n) è una permutazione di V e h ∈ {1, …, n}.",
      "Aggiornamento su nuovo vertice v: sposta v in testa a π (posizione 1), scala i precedenti, e poni h = vecchia posizione di v in π.",
      "Proprietà chiave: l'insieme Inf(ρ) dei vertici visitati infinitamente spesso coincide con gli stati che compaiono nelle prime k posizioni di π per infiniti passi, dove k = max{h visitati i.o.}.",
      "Riduzione a Parity: assegna priorità 2h se i primi h elementi di π formano un insieme accettante in F, altrimenti 2h−1. Poiché il massimo h visitato i.o. identifica Inf(ρ), la parità della massima priorità i.o. decide la condizione di Muller. Con determinatezza posizionale dei parity games sul grafo prodotto, si ottiene una strategia a memoria finita (|V|! · |V|) per il gioco di Muller."
    ],
    answer: "Teorema di Büchi–Landweber: nei giochi ω-regolari, il vincitore è decidibile e possiede sempre una strategia a memoria finita (trasduttore di Mealy).",
    proofLabUrl: "/proofs/chapter-05/parity-determinacy.html"
  },

  // ── MODULO 1: CAPITOLO 6 ──────────────────────────────────────────────────
  {
    id: "c06-planning-preimages",
    module: 1,
    chapter: 6,
    chapterTitle: "Cap. 6 · Planning come Model Checking",
    type: "theorem",
    title: "Weak, Strong e Strong-Cyclic Planning tramite Preimmagini",
    prompt: "Definisci Weak Preimage e Strong Preimage in un dominio non-deterministico e spiega come calcolano piani Weak, Strong e Strong-Cyclic.",
    hint: "Weak Preimage (∃ risultato in Y), Strong Preimage (∀ risultato in Y). Per Strong-Cyclic serve un punto fisso annidato.",
    steps: [
      "Weak Preimage: WPre(Y) = {(s, a) | ∃s' ∈ Exec(s, a) con s' ∈ Y} (esiste almeno un esito buono).",
      "Strong Preimage: SPre(Y) = {(s, a) | Exec(s, a) ≠ ∅ ∧ ∀s' ∈ Exec(s, a), s' ∈ Y} (tutti gli esiti sono buoni).",
      "Strong Plan (garantisce di raggiungere G in un numero finito di passi anche nel caso peggiore): punto fisso μY. (G ∪ Proj_S(SPre(Y))).",
      "Weak Plan (esiste almeno un'esecuzione che raggiunge G): punto fisso con WPre.",
      "Strong-Cyclic Plan (da ogni stato raggiungibile lungo il piano esiste sempre una continuazione verso G, ammettendo cicli sotto fairness): rimuovi iterativamente gli stati/azioni che possono uscire dalla regione candidata, mantenendo solo quelli che hanno un percorso verso G."
    ],
    answer: "Collega direttamente la sintesi di piani non-deterministici agli operatori CTL EX/AX e ai punti fissi simbolici (OBDD) del Cap. 13.",
    proofLabUrl: null
  },

  // ── MODULO 2: CAPITOLO 7 ──────────────────────────────────────────────────
  {
    id: "c07-kripke-smv",
    module: 2,
    chapter: 7,
    chapterTitle: "Cap. 7 · Sistemi reattivi, SMV e Model Checking esplicito",
    type: "theorem",
    title: "Struttura di Kripke e semantica SMV (ASSIGN / TRANS / INIT)",
    prompt: "Definisci formalmente una Struttura di Kripke e spiega come un modello SMV (con moduli, IVAR, ASSIGN, TRANS) viene compilato in essa.",
    hint: "K = (S, S₀, R, L, AP) con R totale. In SMV i moduli vengono appiattiti (flattening) e le variabili d'ingresso IVAR diventano non-determinismo sulle transizioni.",
    steps: [
      "Struttura di Kripke: K = (S, S₀, R, L, AP) dove S è finito, S₀ ⊆ S stati iniziali, R ⊆ S × S relazione di transizione totale (∀s ∃s' (s,s') ∈ R), L: S → 2^{AP} funzione di etichettatura.",
      "Spazio degli stati SMV: prodotto cartesiano dei domini finiti delle variabili di stato (VAR).",
      "Flattening dei moduli: ogni istanza di modulo con parametri passati per riferimento viene espansa prefissando i nomi delle variabili.",
      "Vincoli di transizione: INIT fissa S₀; ASSIGN (init(x), next(x)) e TRANS definiscono R; IVAR introduce variabili non-deterministiche non memorizzate nello stato (riducibili a transizioni multiple).",
      "Processi asincroni (process) vs sincroni: interleaving con variabile implicita running + clausole FAIRNESS (justice) / COMPASSION."
    ],
    answer: "La totalità di R garantisce che ogni computazione massimale sia un cammino infinito (ω-parola su 2^{AP}).",
    proofLabUrl: null
  },
  {
    id: "c07-justice-compassion",
    module: 2,
    chapter: 7,
    chapterTitle: "Cap. 7 · Sistemi reattivi, SMV e Model Checking esplicito",
    type: "theorem",
    title: "Justice (Weak Fairness) vs Compassion (Strong Fairness)",
    prompt: "Scrivi le definizioni formali (su cammini infiniti) di Justice e Compassion per un insieme di stati/transizioni e spiega la differenza operativa.",
    hint: "Justice = □◇(¬enabled ∨ taken), cioè ◇□ enabled → □◇ taken. Compassion = □◇ enabled → □◇ taken.",
    steps: [
      "Justice (Weak Fairness): una transizione τ è just su un cammino π se: se τ è abilitata da un certo punto in poi (◇□ enabled(τ)), allora è eseguita infinitamente spesso (□◇ taken(τ)). Equivalentemente: □◇(¬enabled(τ) ∨ taken(τ)).",
      "Compassion (Strong Fairness): τ è compassionate su π se: se τ è abilitata infinitamente spesso (□◇ enabled(τ)), allora è eseguita infinitamente spesso (□◇ taken(τ)).",
      "Relazione logica: Compassion ⇒ Justice (poiché ◇□ enabled ⇒ □◇ enabled), ma non viceversa.",
      "Esempio di separazione: un processo in competizione che viene abilitato e disabilitato ciclicamente da un altro processo può essere starved pur soddisfacendo Justice, ma non soddisfa Compassion."
    ],
    answer: "In NuSMV: `JUSTICE p` / `FAIRNESS p` corrisponde a □◇ p; `COMPASSION (p, q)` corrisponde a □◇ p → □◇ q.",
    proofLabUrl: null
  },

  // ── MODULO 2: CAPITOLO 8 ──────────────────────────────────────────────────
  {
    id: "c08-s1s-buchi",
    module: 2,
    chapter: 8,
    chapterTitle: "Cap. 8 · Logica S1S e Teorema di Büchi",
    type: "proof",
    title: "Teorema di Büchi (1960): S1S ⟺ ω-regolari",
    prompt: "Dimostra il Teorema di Büchi: un linguaggio L ⊆ Σ^ω è definibile in S1S se e solo se è riconoscibile da un NBA.",
    hint: "(⇒) Codifica le variabili libere come tracce booleane su Σ × {0,1}^k e procedi per induzione sulla formula (¬ → complemento NBA, ∃ → proiezione). (⇐) Codifica l'esistenza di un run accettante con variabili del secondo ordine X_q.",
    steps: [
      "Codifica delle variabili libere: una formula φ(x₁,…,x_m, X₁,…,X_k) su w ∈ Σ^ω si valuta su parole su alfabeto esteso Σ × {0,1}^{m+k} (con vincolo di unicità per variabili del 1° ordine x_i).",
      "(⇒) S1S → NBA (induzione sulla sintassi di φ):",
      "  • Atomi (x < y, y = s(x), x ∈ X, P_a(x)): costruisci esplicitamente piccoli NBA (con verifica di singleton per x, y).",
      "  • Connettivi booleani (∨, ¬): unione e complementazione di NBA (qui serve il Teorema di complementazione di Büchi!).",
      "  • Quantificazione esistenziale (∃X φ): proiezione dell'alfabeto che cancella il bit corrispondente a X (immediato per NBA grazie al non-determinismo!).",
      "(⇐) NBA → S1S: dato A = ({q₁,…,q_n}, Σ, Δ, Q₀, F), scrivi ∃X₁…∃X_n tali che: (1) {X_i} partiziona ℕ, (2) 0 ∈ ⋃_{q ∈ Q₀} X_q, (3) ∀x se x ∈ X_p ∧ P_a(x) allora s(x) ∈ ⋃_{q ∈ Δ(p,a)} X_q, (4) ∀x ∃y > x (y ∈ ⋃_{f ∈ F} X_f)."
    ],
    answer: "Corollario: la soddisfacibilità di S1S (e WS1S) è decidibile, ma per Teorema di Stockmeyer ha complessità non-elementare (torre di esponenziali alta quanto l'alternanza di ¬ e ∃).",
    proofLabUrl: "/proofs/chapter-08/s1s-buchi.html"
  },
  {
    id: "c08-dba-not-closed",
    module: 2,
    chapter: 8,
    chapterTitle: "Cap. 8 · Logica S1S e Teorema di Büchi",
    type: "counterexample",
    title: "DBA ⊊ NBA e non-chiusura di DBA per complemento",
    prompt: "Dimostra che i Deterministic Büchi Automata (DBA) sono strettamente meno espressivi degli NBA e non sono chiusi per complemento.",
    hint: "Usa L = (a+b)* b^ω ('finiti a') vs L^c = (a* b)^ω ('infiniti b').",
    steps: [
      "Controesempio: L = (a+b)* b^ω (parole con un numero finito di 'a', cioè definitivamente solo 'b').",
      "NBA per L: 2 stati (q₀ resta su a,b; salta non-deterministicamente a q₁ ∈ F che cicla solo su b). Quindi L è ω-regolare.",
      "Supponiamo esista un DBA D per L. Costruiamo una parola con infiniti 'a' accettata da D (contraddizione):",
      "  • Partendo da q₀, leggi 'a'. Poiché b^ω ∈ L, da δ̂(q₀, a) leggendo abbastanza 'b' (sia b^{k₁}) D deve visitare F.",
      "  • Poi leggi un altro 'a': poiché a b^{k₁} a b^ω ∈ L, leggendo un certo b^{k₂} D deve visitare ancora F.",
      "  • Iterando si ottiene w = a b^{k₁} a b^{k₂} a … ∉ L il cui run deterministico visita F infinite volte!",
      "Non-chiusura per complemento: L^c = (a* b)^ω è facilmente riconoscibile da un DBA (1 stato accettante su b, non accettante su a), ma L no."
    ],
    answer: "Caratterizzazione (Landweber): un linguaggio ω-regolare è riconoscibile da un DBA se e solo se è della forma W^→ (limite superiore di un linguaggio regolare W ⊆ Σ*).",
    proofLabUrl: null
  },

  // ── MODULO 2: CAPITOLO 9 ──────────────────────────────────────────────────
  {
    id: "c09-mcnaughton",
    module: 2,
    chapter: 9,
    chapterTitle: "Cap. 9 · Automi deterministici e linguaggi Star-Free",
    type: "proof",
    title: "Teorema di McNaughton (1966) e costruzione di Safra",
    prompt: "Enuncia il Teorema di McNaughton (NBA ⟺ DMA) e spiega l'idea della determinizzazione di Safra (alberi di sottoinsiemi).",
    hint: "La subset construction semplice perde traccia di QUALE ramo ha visitato F. Safra organizza i sottoinsiemi in un albero ordinato con marcatori verdi.",
    steps: [
      "Teorema di McNaughton: ogni linguaggio ω-regolare è riconoscibile da un Deterministic Muller Automaton (DMA) (e viceversa, DMA ⊆ NBA).",
      "Problema della subset construction ingenua: un insieme S ⊆ Q mescola cammini che hanno visto F con cammini che non l'hanno visto.",
      "Albero di Safra (stati del determinizzato): ogni nodo v è etichettato da un sottoinsieme non vuoto L(v) ⊆ Q e un nome ∈ {1,…,2n}.",
      "Invarianti dell'albero: (1) i figli hanno etichette disgiunte la cui unione è strettamente contenuta nel genitore; (2) al più n nodi in ogni albero (quindi numero finito di alberi).",
      "Evoluzione a ogni simbolo a: (1) applica Δ(·, a) a ogni nodo; (2) per ogni nodo v con L(v) ∩ F ≠ ∅ crea un nuovo figlio con L(v) ∩ F; (3) elimina duplicati tenendo solo il nodo più vecchio (a sinistra) per ogni stato q ∈ Q; (4) rimuovi nodi vuoti; (5) se L(v) = ⋃_{c figlio} L(c), elimina i figli e marca v di verde (evento di successo!).",
      "Condizione di Rabin/Muller: esiste un nome i che permane stabilmente (non viene eliminato definitivamente) e diventa verde infinite volte (coppia di Rabin (E_i, F_i))."
    ],
    answer: "Complessità di Safra: da n stati NBA a 2^{O(n log n)} stati DRA/DMA (ottimale). Inoltre: DBA ⊊ DMA ≡ DRA ≡ DPA ≡ NBA.",
    proofLabUrl: "/proofs/chapter-09/mcnaughton-determinization.html"
  },
  {
    id: "c09-mcnaughton-papert",
    module: 2,
    chapter: 9,
    chapterTitle: "Cap. 9 · Automi deterministici e linguaggi Star-Free",
    type: "proof",
    title: "Teorema di McNaughton–Papert (Star-Free ⟺ FO[<])",
    prompt: "Definisci i linguaggi Star-Free e dimostra l'equivalenza con la logica del primo ordine FO[<] (Teorema di McNaughton–Papert).",
    hint: "FO[<] → Star-Free per induzione sulla formula usando la congruenza di Ehrenfeucht–Fraïssé ≡_n (profondità di quantificatori n).",
    steps: [
      "Star-Free: chiusura di ∅ e {a} sotto unione, concatenazione e complemento (niente stella di Kleene *, ma Σ* = ∅^c).",
      "(⇒) Star-Free → FO[<]: induzione strutturale su E: Σ* è sempre vero, a è ∃x (x = min ∧ …), unione è ∨, complemento è ¬, concatenazione E₁·E₂ si esprime relativizzando i quantificatori rispetto a un punto di taglio x (∀y < x / ∀y ≥ x).",
      "(⇐) FO[<] → Star-Free: definisci u ≡_n v se u e v soddisfano le stesse formule FO[<] di profondità di quantificatori ≤ n.",
      "Proprietà di ≡_n: (1) ha indice finito (numero finito di formule non equivalenti fino a profondità n); (2) è una congruenza rispetto alla concatenazione; (3) soddisfa la proprietà aperiodica: u^k ≡_n u^{k+1} per k abbastanza grande (k = 2^n).",
      "Quindi ogni classe di ≡_n (e quindi ogni linguaggio FO[<]) è unione finita di classi di un monoide aperiodico → Star-Free (per Schützenberger / induzione su ≡_n^1)."
    ],
    answer: "Insieme al Teorema di Kamp (Cap. 11), chiude il cerchio: Star-Free ⟺ FO[<] ⟺ LTL (su parole finite e infinite).",
    proofLabUrl: "/proofs/chapter-09/mcnaughton-papert.html"
  },

  // ── MODULO 2: CAPITOLO 10 ─────────────────────────────────────────────────
  {
    id: "c10-tree-top-down-vs-bottom-up",
    module: 2,
    chapter: 10,
    chapterTitle: "Cap. 10 · Linguaggi e automi ad alberi",
    type: "proof",
    title: "Tree Automata finiti: Top-Down vs Bottom-Up (Determinizzazione)",
    prompt: "Dimostra che su alberi finiti i Bottom-Up Tree Automata deterministici (DBTA) equivalgono ai non-deterministici (NBTA), mentre i Top-Down deterministici (DTTA) sono strettamente più deboli.",
    hint: "Bottom-up si determinizza con la subset construction sulle foglie/nodi. Per DTTA, mostra che non può riconoscere L = {f(a,b), f(b,a)}.",
    steps: [
      "Controesempio DTTA: sia L = {f(a, b), f(b, a)}. Un DTTA parte dalla radice f nello stato q₀ e assegna deterministicamente (q_L, q_R) = δ(q₀, f) ai due figli.",
      "Poiché accetta f(a, b) e f(b, a), q_L deve accettare sia 'a' che 'b', e q_R deve accettare sia 'a' che 'b' ⇒ il DTTA accetterebbe anche f(a, a), contraddizione!",
      "Equivalenza NBTA ↔ NTTA: le regole δ(q, a) → (q₁, q₂) (top-down) sono semplicemente invertite in δ(q₁, q₂, a) → q (bottom-up), scambiando stato iniziale e stati finali.",
      "Determinizzazione NBTA → DBTA: stati 2^Q; una foglia 'a' riceve il macro-stato {q | a → q}; un nodo 'f' con figli in macro-stati S₁, S₂ riceve {q | ∃q₁ ∈ S₁, q₂ ∈ S₂ con δ(q₁, q₂, f) → q}. Accetta se alla radice S ∩ F ≠ ∅."
    ],
    answer: "Grazie ai DBTA, i linguaggi regolari di alberi finiti sono chiusi per tutte le operazioni booleane (unione, intersezione, complemento) e il vuoto è decidibile (e WS2S è decidibile).",
    proofLabUrl: "/proofs/chapter-10/tree-automata-determinization.html"
  },
  {
    id: "c10-rabin-s2s",
    module: 2,
    chapter: 10,
    chapterTitle: "Cap. 10 · Linguaggi e automi ad alberi",
    type: "theorem",
    title: "Alberi infiniti: Büchi non chiuso per complemento & Teorema di Rabin",
    prompt: "Perché gli automi di Büchi su alberi infiniti NON sono chiusi per complemento, e cosa afferma il Teorema di Rabin per S2S?",
    hint: "I rami infiniti possono essere 'infiniti ma non controllabili contemporaneamente' da un Büchi; serve la condizione di Rabin (coppie (E_i, F_i)).",
    steps: [
      "Su alberi infiniti, un Büchi Tree Automaton (BTA) richiede che OGNI ramo infinito soddisfi la condizione di Büchi (visiti F i.o.).",
      "Teorema (Rabin): esistono linguaggi riconoscibili da BTA il cui complemento NON è riconoscibile da alcun BTA (es. alberi binari su {a,b} con almeno un ramo con infiniti 'a' — il complemento 'tutti i rami hanno finiti a' non è BTA-riconoscibile).",
      "Teorema di Complementazione di Rabin: la classe degli automi ad alberi di Rabin (RTA, dove ogni ramo infinito soddisfa ⋁_i (Inf(π) ∩ E_i = ∅ ∧ Inf(π) ∩ F_i ≠ ∅)) È chiusa per complemento (e proiezione).",
      "Teorema di Decidibilità di Rabin: il vuoto per RTA è decidibile (riduzione a giochi di parità / Rabin su grafo finito). Conseguenza: S2S (logica del secondo ordine su albero binario infinito) è decidibile!"
    ],
    answer: "S2S è la 'madre' della decidibilità di moltissime logiche temporali ramificate (CTL, CTL*, μ-calcolo) per interpretazione sull'albero delle computazioni.",
    proofLabUrl: null
  },

  // ── MODULO 2: CAPITOLO 11 ─────────────────────────────────────────────────
  {
    id: "c11-kamp",
    module: 2,
    chapter: 11,
    chapterTitle: "Cap. 11 · Linear Temporal Logic (LTL)",
    type: "theorem",
    title: "Teorema di Kamp e Gabbay Separation Theorem",
    prompt: "Cosa afferma il Teorema di Kamp? Qual è il ruolo di LTL+P (con passato) e del Teorema di separazione di Gabbay?",
    hint: "LTL (anche solo futuro, con U e X) ha la stessa espressività di FO[<]. LTL+P è esponenzialmente più succinta di LTL.",
    steps: [
      "Teorema di Kamp (1968): su modelli lineari discreti (ℕ, <), LTL (con Next X e Until U) è espressivamente equivalente alla logica del primo ordine FO[<] (e quindi ai linguaggi Star-Free per McNaughton–Papert).",
      "Non-esprimibilità in LTL: linguaggi di conteggio modulo k come (aa)^ω ('p vale alle posizioni pari') non sono definibili in LTL (ma l'alternanza sì, se non richiede conteggio modulare puro).",
      "LTL+P (con operatori passati Yesterday Y e Since S): ha la STESSA espressività di LTL puro (Teorema di Separazione di Gabbay: ogni formula LTL+P è equivalente a una combinazione booleana di formule pure di passato e pure di futuro, valutate all'istante 0 il passato sparisce).",
      "Succinctness: LTL+P può essere esponenzialmente (o non-elementarmente, a seconda delle varianti) più compatta di LTL pura."
    ],
    answer: "Su parole finite/infinite: Star-Free ⟺ FO[<] ⟺ LTL ⊊ S1S (ω-regolari).",
    proofLabUrl: "/proofs/chapter-11/kamp-theorem.html"
  },
  {
    id: "c11-tableau-vardi-wolper",
    module: 2,
    chapter: 11,
    chapterTitle: "Cap. 11 · Linear Temporal Logic (LTL)",
    type: "proof",
    title: "Traduzione LTL → GNBA/NBA (Tableau di Vardi–Wolper)",
    prompt: "Descrivi la costruzione del Tableau / GNBA per una formula LTL φ usando Closure CL(φ) e atomi consistenti, ed enuncia il Fulfilling Path Theorem.",
    hint: "CL(φ) contiene sottoformule e loro negazioni; un atomo è un sottoinsieme massimalmente consistente di CL(φ); le promesse α U β vanno soddisfatte infinitamente spesso.",
    steps: [
      "Chiusura CL(φ): tutte le sottoformule di φ e le loro negazioni (identificando ¬¬ψ ≡ ψ). Ha dimensione |CL(φ)| ≤ 2|φ|.",
      "φ-atomi: sottoinsiemi A ⊆ CL(φ) localmente consistenti (per ¬, ∧, ∨ e regole di espansione di Until: α U β ∈ A ⟺ β ∈ A ∨ (α ∈ A ∧ X(α U β) ∈ A)).",
      "Grafo del Tableau: nodi = atomi; archi A → B rispettano i requisiti Next: Xψ ∈ A ⟺ ψ ∈ B.",
      "Promesse e Fulfilling Paths: un cammino infinito π nel tableau è fulfilling se per ogni α U β ∈ CL(φ), se α U β compare in π[i] allora esiste j ≥ i con β ∈ π[j].",
      "Fulfilling Path Theorem: φ è soddisfacibile ⟺ esiste un cammino fulfilling che parte da un atomo contenente φ. Passando a GNBA: un insieme di accettazione F_{αUβ} = {A | β ∈ A ∨ α U β ∉ A} per ogni U ∈ CL(φ)."
    ],
    answer: "Dimensione del GNBA/NBA risultante: 2^{O(|φ|)}. Da qui segue che la soddisfacibilità LTL è in PSPACE (in realtà PSPACE-complete).",
    proofLabUrl: "/proofs/chapter-11/vardi-wolper-tableau.html"
  },

  // ── MODULO 2: CAPITOLO 12 ─────────────────────────────────────────────────
  {
    id: "c12-ltl-mc",
    module: 2,
    chapter: 12,
    chapterTitle: "Cap. 12 · LTL Model Checking e Fairness",
    type: "proof",
    title: "Automata-Theoretic LTL Model Checking e complessità",
    prompt: "Spiega l'algoritmo automata-theoretic per verificare K ⊨ φ in LTL e dimostra perché il problema è PSPACE-complete.",
    hint: "K ⊨ φ ⟺ L(K) ⊆ L(φ) ⟺ L(K) ∩ L(¬φ) = ∅. Costruisci il prodotto K × A_{¬φ}.",
    steps: [
      "Riduzione al vuoto: K ⊨ φ ⟺ ogni cammino di K soddisfa φ ⟺ L(K) ∩ L(A_{¬φ}) = ∅.",
      "Costruzione dell'automa prodotto K × A_{¬φ} (dove K è visto come NBA con tutti gli stati accettanti) e ricerca di un ciclo raggiungibile che visiti F_{A_{¬φ}} (o tutte le componenti di un GNBA).",
      "Complessità nel modello |K| e nella formula |φ|: il prodotto ha dimensione O(|K| · 2^{O(|φ|)}). La ricerca del vuoto si fa on-the-fly in spazio polinomiale in |φ| e logaritmico in |K| (NLOGSPACE in |K|, PSPACE in |φ|).",
      "PSPACE-hardness: riduzione dalla soddisfacibilità LTL (verifica sul modello universale K_univ che genera tutte le tracce in (2^{AP})^ω: K_univ ⊨ ¬φ ⟺ φ insoddisfacibile) oppure da QBF / macchina di Turing in spazio polinomiale."
    ],
    answer: "A differenza di CTL (che è PTIME), LTL Model Checking è PSPACE-complete nella lunghezza della formula, ma lineare nella dimensione del modello (per φ fissata).",
    proofLabUrl: "/proofs/chapter-12/ltl-model-checking.html"
  },
  {
    id: "c12-adequate-subgraph",
    module: 2,
    chapter: 12,
    chapterTitle: "Cap. 12 · LTL Model Checking e Fairness",
    type: "theorem",
    title: "Behavior Graph, SCC e Adequate Subgraph con Fairness",
    prompt: "Come funziona l'algoritmo diretto (Manna–Pnueli) per LTL Model Checking con Justice e Compassion tramite Adequate Subgraph?",
    hint: "Un SCC raggiungibile S nel behavior graph è un controesempio valido se è Fulfilling, Just e Compassionate.",
    steps: [
      "Behavior Graph: prodotto tra gli stati di K e gli atomi del tableau di ¬φ (mantenendo solo coppie consistenti con l'etichettatura L(s)).",
      "Su un grafo finito, ogni cammino infinito si stabilizza definitivamente in una Strongly Connected Component (SCC) S.",
      "Condizioni di Adequate Subgraph per una SCC raggiungibile S:",
      "  1. Fulfilling: per ogni α U β che compare in qualche atomo di S, esiste un nodo in S con β (o ¬(α U β)).",
      "  2. Just: ogni transizione τ è presa in S, oppure non è abilitata in almeno un nodo di S.",
      "  3. Compassionate: ogni transizione τ è presa in S, oppure non è abilitata in NESSUN nodo di S.",
      "Algoritmo: pota iterativamente le SCC che violano una delle 3 condizioni; K ⊨ φ sotto fairness ⟺ nessun Adequate Subgraph è raggiungibile da nodi iniziali contenenti ¬φ."
    ],
    answer: "Nota la simmetria: se τ viola Compassion in S (abilitata in almeno un nodo ma mai presa), la rimozione di τ o la potatura dell'SCC può spezzare S in sotto-SCC più piccole da ricontrollare.",
    proofLabUrl: null
  },

  // ── MODULO 2: CAPITOLO 13 ─────────────────────────────────────────────────
  {
    id: "c13-ctl-vs-ltl",
    module: 2,
    chapter: 13,
    chapterTitle: "Cap. 13 · CTL e Symbolic Model Checking",
    type: "counterexample",
    title: "Incomparabilità espressiva tra LTL e CTL (entro CTL*)",
    prompt: "Dimostra che LTL e CTL sono espressivamente incomparabili fornendo una formula CTL non esprimibile in LTL e una formula LTL non esprimibile in CTL.",
    hint: "CTL-only: AG EF p (reset/ripartenza). LTL-only: FG p (o F(p ∧ Xp)).",
    steps: [
      "Formula in CTL ma NON in LTL: AG EF p ('da ogni stato raggiungibile è sempre possibile tornare a p').",
      "  • Idea della prova: considera due strutture K₁ e K₂ con le stesse tracce lineari (un ramo che cicla su ¬p vs uno che permette sempre di scegliere p). Nessuna formula LTL le distingue, ma AG EF p sì.",
      "Formula in LTL ma NON in CTL: A(FG p) (oppure A(F(p ∧ Xp))).",
      "  • Idea della prova: in CTL ogni operatore temporale è legato a un quantificatore di cammino (E o A). Confrontando alberi di srotolamento in cui si può sfuggire a FG p solo attraverso scelte ripetute, nessuna formula CTL cattura FG p su tutti i cammini (AF AG p è strettamente più forte di A FG p!).",
      "Differenza di complessità: CTL Model Checking è in PTIME: O(|K| · |φ|), mentre LTL è PSPACE-complete."
    ],
    answer: "CTL* contiene sia LTL che CTL. Il frammento comune è molto piccolo (essenzialmente proprietà di sicurezza/invarianza universali semplici).",
    proofLabUrl: null
  },
  {
    id: "c13-ctl-fixpoints",
    module: 2,
    chapter: 13,
    chapterTitle: "Cap. 13 · CTL e Symbolic Model Checking",
    type: "proof",
    title: "Caratterizzazione a punti fissi di CTL (Knaster–Tarski)",
    prompt: "Esprimi EF, AF, EG, AG, EU, AU come punti fissi minimi (μ) o massimi (ν) di trasformatori di predicati monotoni, e giustifica la terminazione su stati finiti.",
    hint: "Le proprietà di eventualità (EF, AF, EU) sono punti fissi minimi μZ; quelle di invarianza/sicurezza (EG, AG) sono punti fissi massimi νZ.",
    steps: [
      "Trasformatore base: Pre_∃(Z) = {s | ∃s' ∈ Z con (s,s') ∈ R} (= EX Z); Pre_∀(Z) = {s | ∀s', (s,s') ∈ R ⇒ s' ∈ Z} (= AX Z).",
      "Formule di punto fisso su reticolo completo (2^S, ⊆):",
      "  • EF p = μZ. (p ∪ EX Z) — parte da ∅ e itera verso l'alto.",
      "  • EG p = νZ. (p ∩ EX Z) — parte da S e pota gli stati senza successori in Z.",
      "  • E[p U q] = μZ. (q ∪ (p ∩ EX Z)); A[p U q] = μZ. (q ∪ (p ∩ AX Z)).",
      "  • AG p = νZ. (p ∩ AX Z); AF p = μZ. (p ∪ AX Z).",
      "Teorema di Knaster–Tarski: ogni operatore monotono f: 2^S → 2^S su insieme finito S raggiunge μf iterando f^k(∅) e νf iterando f^k(S) in al più |S| passi."
    ],
    answer: "Questa caratterizzazione permette di implementare il Model Checking CTL simbolicamente usando solo operazioni booleane e quantificazioni esistenziali su OBDD.",
    proofLabUrl: "/proofs/chapter-13/ctl-fixed-points.html"
  },
  {
    id: "c13-obdd-bmc",
    module: 2,
    chapter: 13,
    chapterTitle: "Cap. 13 · CTL e Symbolic Model Checking",
    type: "theorem",
    title: "OBDD (Canonicità) e Bounded Model Checking (BMC via SAT)",
    prompt: "Quali sono le proprietà di riduzione di un OBDD e perché garantiscono la canonicità? Come funziona il BMC per LTL con (k, l)-loop?",
    hint: "OBDD: ordinamento fisso delle variabili + eliminazione nodi ridondanti e isomorfi. BMC: srotola la relazione di transizione per k passi e codifica i cicli come l-loop.",
    steps: [
      "OBDD (Ordered Reduced BDD): (1) le variabili compaiono nello stesso ordine su ogni cammino radice→foglia; (2) nessun nodo ha i due figli uguali (low = high); (3) nessun sottoalbero isomorfo duplicato.",
      "Canonicità (Bryant): fissato l'ordine delle variabili, ogni funzione booleana ha un UNICO OBDD ridotto ⇒ il test di equivalenza/soddisfacibilità è O(1) (confronto puntatori).",
      "Critica: la dimensione dell'OBDD dipende fortemente dall'ordine scelto (es. moltiplicatore è sempre esponenziale).",
      "BMC via SAT: per bound k, costruisci [[M, ¬φ]]_k = I(s₀) ∧ ⋀_{i=0}^{k-1} R(s_i, s_{i+1}) ∧ [[¬φ]]_k.",
      "Codifica dei cammini infiniti in BMC: aggiungi disgiunzioni per un (k, l)-loop (R(s_k, s_l) per qualche 0 ≤ l ≤ k) così che l'unrolling rappresenti un lasso infinito."
    ],
    answer: "BMC è incompleto per proprietà di sicurezza senza bound di completezza (diametro), ma è potentissimo per trovare bug (falsificazione) rispetto agli OBDD.",
    proofLabUrl: null
  },

  // ── MODULO 2: CAPITOLO 14 ─────────────────────────────────────────────────
  {
    id: "c14-angluin-lstar",
    module: 2,
    chapter: 14,
    chapterTitle: "Cap. 14 · Learning di linguaggi regolari (L*)",
    type: "proof",
    title: "Algoritmo L* di Angluin: T-minimalità, T-completezza e terminazione",
    prompt: "Descrivi l'algoritmo L* di Angluin (MAT: Membership + Equivalence Queries), definisci T-minimalità e T-completezza, e dimostra la terminazione in tempo polinomiale.",
    hint: "La tabella di osservazione (S, T) approssima ~_L con ~_{L,T}. Ogni promozione in S aumenta |S| ≤ n (numero di stati del DFA minimo).",
    steps: [
      "Modello MAT: l'insegnante risponde a Membership Queries (w ∈ L?) e Equivalence Queries (L(A) = L? oppure restituisce un controesempio w).",
      "Tabella di osservazione: righe S ∪ (S·Σ), colonne T (suffissi). Ogni riga s ha un profilo binario row(s) = ⟨Table(s, t)⟩_{t ∈ T}.",
      "T-minimalità (consistenza): ∀s₁, s₂ ∈ S, row(s₁) = row(s₂) ⇒ s₁ = s₂ (al più un rappresentante per classe di ~_{L,T}).",
      "T-completezza: ∀s ∈ S, ∀a ∈ Σ, ∃s' ∈ S con row(s·a) = row(s') (ogni transizione resta nei rappresentanti noti).",
      "Ciclo L*: (1) se non T-completa, promuovi s·a in S; (2) quando è T-completa e T-minima, costruisci il DFA quoziente A e fai EQ(A); (3) su controesempio w, aggiungi tutti i suffissi di w a T (il nuovo test distingue almeno due stati precedentemente fusi, rompendo la completezza o la minimalità).",
      "Terminazione: ogni iterazione aggiunge almeno una nuova classe di ~_{L,T} in S, e per Myhill–Nerode index(~_{L,T}) ≤ index(~_L) = n_min. Quindi al più n_min Equivalence Queries e tempo polinomiale in n_min e |w_max|."
    ],
    answer: "Applicazione tipica nella verifica: Assume-Guarantee Reasoning (apprendimento automatico di assunzioni minimali per verificare sistemi composti).",
    proofLabUrl: "/proofs/chapter-14/angluin-learning.html"
  },

  // ── MODULO 2: CAPITOLO 15 ─────────────────────────────────────────────────
  {
    id: "c15-tamarin",
    module: 2,
    chapter: 15,
    chapterTitle: "Cap. 15 · Verifica di protocolli di sicurezza con Tamarin",
    type: "theorem",
    title: "Multiset Rewriting, Fatti (Linear/Persistent), Freshness e Trace Properties",
    prompt: "Spiega la semantica formale di un protocollo in Tamarin: termini/equazioni, fatti lineari vs persistenti, regole di riscrittura multiset, azioni e formule sulle tracce.",
    hint: "Lo stato globale è un multinsieme di fatti; le regole consumano fatti lineari ma non quelli persistenti (!F); fr(n) genera nonce freschi; le proprietà sono formule FO su azioni + ordine temporale #i < #j.",
    steps: [
      "Termini e Teoria Equazionale: messaggi modellati come algebre di termini modulo equazioni subterm-convergenti (es. dec(enc(m, k), k) = m).",
      "Stato come multinsieme di Fatti: fatti lineari (consumati da una regola) vs fatti persistenti `!F` (mai consumati, es. chiavi pubbliche o conoscenza dell'attaccante K(m)).",
      "Regola di riscrittura: `[Premesse] --[Azioni]--> [Conclusioni]`. Un passo consuma le premesse lineari (sostituendo le variabili), verifica le persistenti, e aggiunge le conclusioni.",
      "Freshness (`Fr(~n)`): fatto speciale che garantisce che il valore `~n` sia unico in tutta la traccia (modellazione ideale dei nonce).",
      "Traccia e Proprietà: una traccia è la sequenza delle azioni osservabili con timestamp #i. I lemmi di sicurezza (es. secrecy, authentication/injective agreement) sono formule del primo ordine su azioni e ordinamento #i < #j."
    ],
    answer: "Tamarin supporta protocolli con numero non limitato di sessioni e ragionamento all'indietro tramite constraint solving (non-terminazione possibile nel caso generale).",
    proofLabUrl: null
  },

  // ── ESPANSIONE: MODULO 1 (CAP. 1–6) ───────────────────────────────────────
  {
    id: "c01-dfa-nfa-def",
    module: 1,
    chapter: 1,
    chapterTitle: "Cap. 1 · Automi finiti e linguaggi regolari",
    type: "theorem",
    title: "DFA vs NFA: definizioni formali, δ̂ e completamento (sink)",
    prompt: "Scrivi le definizioni formali di DFA, funzione di transizione estesa δ̂, completamento con stato sink, e confrontale con NFA.",
    hint: "In un DFA δ: Q × Σ → Q è una funzione (totale se completo); in un NFA Δ: Q × Σ → 2^Q e Q₀ ⊆ Q.",
    steps: [
      "DFA: A = (Q, Σ, δ, q₀, F) con Q finito, δ: Q × Σ → Q (totale o parziale), q₀ ∈ Q, F ⊆ Q.",
      "Funzione estesa δ̂(q, ε) = q e δ̂(q, ua) = δ(δ̂(q, u), a). Linguaggio L(A) = {w ∈ Σ* | δ̂(q₀, w) ∈ F}.",
      "Completamento (Sink completion): se δ è parziale, aggiungi uno stato pozzo q_sink ∉ F con δ(q_sink, a) = q_sink per ogni a ∈ Σ e reindirizza tutte le transizioni mancanti a q_sink.",
      "NFA: N = (Q, Σ, Δ, Q₀, F) con Q₀ ⊆ Q e Δ: Q × Σ → 2^Q. Accetta w se esiste almeno un run da q ∈ Q₀ a f ∈ F."
    ],
    answer: "Il completamento è indispensabile prima di fare il complemento di un DFA (scambiando F con Q \\ F): su un DFA parziale o un NFA scambiare F e Q \\ F è sbagliato!",
    proofLabUrl: null
  },
  {
    id: "c02-epsilon-removal",
    module: 1,
    chapter: 2,
    chapterTitle: "Cap. 2 · Linguaggi regolari e problemi decisionali",
    type: "proof",
    title: "ε-NFA, ε-chiusura e Teorema di ε-removal",
    prompt: "Definisci l'ε-chiusura ECLOSE(q) e dimostra la correttezza della rimozione delle ε-transizioni da un ε-NFA.",
    hint: "Sostituisci Δ(q, a) con ECLOSE(Δ(ECLOSE(q), a)) e aggiorna gli stati finali (o iniziali).",
    steps: [
      "ε-chiusura: ECLOSE(q) è l'insieme degli stati raggiungibili da q usando zero o più ε-transizioni (punto fisso minimo).",
      "Costruzione senza ε: mantieni Q e Q₀ (oppure Q₀' = ECLOSE(Q₀)), poni Δ'(q, a) = ⋃_{p ∈ ECLOSE(q)} ECLOSE(Δ(p, a)) e F' = {q ∈ Q | ECLOSE(q) ∩ F ≠ ∅} (se ε ∈ L, cioè Q₀ ∩ F' ≠ ∅, lo stato iniziale è finale).",
      "Invariante su w ∈ Σ+: δ̂'(q, w) = ECLOSE(δ̂_ε(q, w)) per induzione su |w| ≥ 1.",
      "Caso w = ε: ε ∈ L(N') ⟺ Q₀ ∩ F' ≠ ∅ ⟺ ECLOSE(Q₀) ∩ F ≠ ∅ ⟺ ε ∈ L(N)."
    ],
    answer: "Nella costruzione equivalente (spesso usata nei testi), si definisce Δ'(q, a) = Δ(ECLOSE(q), a) e F' = {q | ECLOSE(q) ∩ F ≠ ∅} (o viceversa su Q₀' = ECLOSE(Q₀)).",
    proofLabUrl: "/proofs/chapter-02/epsilon-removal.html"
  },
  {
    id: "c02-regex-variants",
    module: 1,
    chapter: 2,
    chapterTitle: "Cap. 2 · Linguaggi regolari e problemi decisionali",
    type: "theorem",
    title: "Espressioni regolari ristrette, generali e Star-Free",
    prompt: "Qual è la differenza sintattica ed espressiva tra espressioni regolari ristrette, generali (con ∩ e ¬) e Star-Free?",
    hint: "Ristrette: {+, ·, *}. Generali: {+, ·, *, ∩, ¬} (stessa espressività, ma non-elementarmente più succinte!). Star-Free: {+, ·, ¬} senza *.",
    steps: [
      "Restricted regex: atomi ∅, ε, a ∈ Σ e operatori ∪ (+), ·, *.",
      "General regex: aggiungono ∩ e complemento ¬. Per chiusura dei linguaggi regolari (Cap. 2) hanno la STESSA espressività delle ristrette (tutti i linguaggi regolari).",
      "Succinctness: le general regex possono essere non-elementarmente più compatte delle ristrette (ogni ¬ può causare un blow-up esponenziale 2^n via determinizzazione!).",
      "Star-Free expressions: usano ∅, a, +, ·, ¬ ma VIETANO *. Sono strettamente meno espressive dei regolari (es. (aa)* non è Star-Free; coincidono con FO[<])."
    ],
    answer: "Attenzione: in Star-Free Σ* è comunque esprimibile come ¬∅!",
    proofLabUrl: null
  },
  {
    id: "c02-closure-constructions",
    module: 1,
    chapter: 2,
    chapterTitle: "Cap. 2 · Linguaggi regolari e problemi decisionali",
    type: "proof",
    title: "Chiusura dei linguaggi regolari (Prodotto, Complemento, Concat/Star)",
    prompt: "Come si costruiscono gli automi per Unione, Intersezione, Complemento, Concatenazione e Kleene Star di linguaggi regolari?",
    hint: "Unione/Intersezione: prodotto cartesiano sui DFA (o ε-archi sugli NFA). Complemento: SOLO su DFA completo!",
    steps: [
      "Unione e Intersezione (via DFA completi A₁, A₂): automa prodotto con Q = Q₁ × Q₂, δ((q₁,q₂), a) = (δ₁(q₁,a), δ₂(q₂,a)), F_∩ = F₁ × F₂, F_∪ = (F₁ × Q₂) ∪ (Q₁ × F₂).",
      "Complemento: richiede DFA completo A = (Q, Σ, δ, q₀, F); il complemento ha F^c = Q \\ F.",
      "Concatenazione L₁·L₂: collega ogni f ∈ F₁ con ε-transizione a Q₀² (mantenendo F = F₂).",
      "Kleene Star L*: aggiungi nuovo stato iniziale/finale q_new con ε-archi verso Q₀ e da ogni f ∈ F verso Q₀."
    ],
    answer: "Il prodotto cartesiano ha costo O(|Q₁|·|Q₂|). Sul complemento di un NFA serve prima la subset construction (O(2^|Q|)).",
    proofLabUrl: "/proofs/chapter-02/regular-closure.html"
  },
  {
    id: "c02-small-model",
    module: 1,
    chapter: 2,
    chapterTitle: "Cap. 2 · Linguaggi regolari e problemi decisionali",
    type: "proof",
    title: "Small Model Property per automi finiti",
    prompt: "Enuncia e dimostra la Small Model Property per NFA/DFA (e il corollario sulla finitezza/infinità del linguaggio).",
    hint: "Se una parola accettante ha lunghezza ≥ |Q|, per il principio dei cassetti uno stato si ripete e puoi tagliare il ciclo.",
    steps: [
      "Enunciato: per un automa finito A con n = |Q| stati, L(A) ≠ ∅ ⟺ ∃w ∈ L(A) con |w| < n.",
      "Dimostrazione (⇒): sia w la parola più corta in L(A). Se |w| ≥ n, un run accettante ha |w| + 1 ≥ n + 1 stati; per il principio dei cassetti uno stato q si ripete alle posizioni i < j.",
      "Rimuovendo il segmento w[i..j-1] si ottiene w' ∈ L(A) strettamente più corta di w, contraddizione!",
      "Corollario (Infinità): L(A) è infinito ⟺ esiste w ∈ L(A) con n ≤ |w| < 2n (pumping lemma / ciclo raggiungibile che porta a F)."
    ],
    answer: "Questa è la forma su parole finite dello stesso argomento di taglio dei cicli usato per il lasso u·v^ω negli NBA.",
    proofLabUrl: "/proofs/chapter-02/small-model-property.html"
  },
  {
    id: "c03-non-ultimately-periodic",
    module: 1,
    chapter: 3,
    chapterTitle: "Cap. 3 · Automi su parole infinite",
    type: "counterexample",
    title: "Parole non ultimamente periodiche e limiti della memoria finita",
    prompt: "Fai un esempio di ω-parola non ultimamente periodica e spiega perché un NBA non può riconoscere un linguaggio che contiene SOLO parole non ultimamente periodiche.",
    hint: "Esempio: w = a b a b^2 a b^3 a b^4 … Per il teorema del vuoto, ogni linguaggio ω-regolare non vuoto contiene almeno una parola u·v^ω.",
    steps: [
      "Esempio di ω-parola non ultimamente periodica: w = a b a b² a b³ a b⁴ … (i blocchi di 'b' crescono senza limite, quindi non può mai stabilizzarsi in u·v^ω).",
      "Un singolo linguaggio ω-regolare PUÒ contenere parole non ultimamente periodiche (es. (a+b)^ω le contiene tutte!).",
      "Tuttavia, se L ≠ ∅ è ω-regolare, per il Teorema di decidibilità del vuoto (lasso u·v^ω), L DEVE contenere almeno una parola ultimamente periodica u·v^ω.",
      "Quindi nessun linguaggio formato esclusivamente da parole aperiodiche (come {a b a b² a b³ …}) può essere ω-regolare."
    ],
    answer: "Principio generale dell'orale: i linguaggi ω-regolari non distinguono singole parole aperiodiche isolate, ma possono comunque contenerle in insiemi più ampi.",
    proofLabUrl: null
  },
  {
    id: "c03-concat-omega-power",
    module: 1,
    chapter: 3,
    chapterTitle: "Cap. 3 · Automi su parole infinite",
    type: "proof",
    title: "Chiusura degli NBA per U·L e V^ω (attenzione a ε ∈ V!)",
    prompt: "Come si costruisce l'NBA per U · L (U regolare, L ω-regolare) e per V^ω (V regolare)? Perché bisogna escludere ε da V?",
    hint: "Se ε ∈ V, l'espressione V^ω potrebbe generare parole finite (concatenando ε infinite volte)! Bisogna prima sostituire V con V \\ {ε}.",
    steps: [
      "U · L (con NFA A_U e NBA A_L): collega gli stati finali di A_U agli stati iniziali di A_L tramite ε-transizioni (o rimozione diretta), mantenendo come insieme di Büchi solo F_L.",
      "Perché solo F_L? Perché un run in A_U deve essere finito: se passasse in F_U infinite volte senza entrare in A_L, non apparterrebbe a U·L.",
      "V^ω (con NFA A_V): prima rimuovi ε da L(A_V) (intersezione con Σ+) così ogni iterazione consuma almeno 1 simbolo.",
      "Costruzione NBA per (V \\ {ε})^ω: aggiungi un nuovo stato q_new ∈ F (unico stato accettante!) con transizioni entranti dalle entrate in F_V e uscenti come da Q₀^V. Così ogni visita a q_new garantisce la fine di una parola non vuota di V e l'inizio della successiva."
    ],
    answer: "Senza la rimozione di ε, un ciclo di ε-transizioni su q_new accetterebbe parole finite o si bloccherebbe su un suffisso vuoto.",
    proofLabUrl: "/proofs/chapter-03/omega-closure.html"
  },
  {
    id: "c04-saturation-fingerprint",
    module: 1,
    chapter: 4,
    chapterTitle: "Cap. 4 · Complementazione di linguaggi ω-regolari",
    type: "proof",
    title: "Saturazione e Impronta Ultimamente Periodica (Fingerprint)",
    prompt: "Enuncia e dimostra il Lemma di saturazione e il teorema dell'Impronta Ultimamente Periodica per linguaggi ω-regolari.",
    hint: "Se due linguaggi ω-regolari L₁, L₂ contengono le stesse parole u·v^ω, allora L₁ = L₂ (usa la differenza simmetrica!).",
    steps: [
      "Saturazione: una congruenza ≈ satura L se per ogni coppia (U, V) di classi, U·V^ω ⊆ L oppure U·V^ω ∩ L = ∅. Ne segue che L è unione finita di tali prodotti di classi.",
      "Impronta Ultimamente Periodica: siano L₁, L₂ ω-regolari. Se L₁ ∩ UP = L₂ ∩ UP (dove UP = {u·v^ω}), allora L₁ = L₂.",
      "Dimostrazione: considera L_diff = (L₁ \\ L₂) ∪ (L₂ \\ L₁). Poiché gli ω-regolari sono chiusi per complemento, intersezione e unione, L_diff è ω-regolare.",
      "Se L₁ ≠ L₂, allora L_diff ≠ ∅. Per il teorema del vuoto di Büchi, L_diff deve contenere una parola u·v^ω ∈ UP, contraddicendo L₁ ∩ UP = L₂ ∩ UP!"
    ],
    answer: "Questo risultato dipende in modo cruciale dalla chiusura per complemento degli ω-regolari!",
    proofLabUrl: "/proofs/chapter-04/buchi-complementation.html"
  },
  {
    id: "c05-church-synthesis",
    module: 1,
    chapter: 5,
    chapterTitle: "Cap. 5 · Sintesi e giochi infiniti",
    type: "theorem",
    title: "Problema di Sintesi di Church e Trasduttori di Mealy",
    prompt: "Formula il Problema di Sintesi di Church rispetto al Model Checking e definisci formalmente un trasduttore di Mealy.",
    hint: "In MC: dato M e φ, verifica M ⊨ φ. Nella sintesi: data una specifica φ(I, O) su input I e output O, costruisci automaticamente un sistema (Mealy) che garantisca φ per ogni sequenza di input.",
    steps: [
      "Sintesi di Church: dato alfabeto di input I, output O e specifica ω-regolare L ⊆ (I × O)^ω, decidere se esiste una strategia/programma f: I+ → O tale che per ogni i₀ i₁ … ∈ I^ω la traccia (i₀, f(i₀))(i₁, f(i₀i₁))… ∈ L, e in caso affermativo sintetizzarlo come macchina a stati finiti.",
      "Trasduttore di Mealy: M = (Q, I, O, δ, λ, q₀) con δ: Q × I → Q e funzione di output sulle transizioni λ: Q × I → O.",
      "Automaton-to-Game: determinizza la specifica in un DMA/DRA/DPA, poi sdoppia ogni passo in una mossa dell'Ambiente (sceglie i ∈ I) seguita da una mossa del Sistema (sceglie o ∈ O)."
    ],
    answer: "La determinizzazione (McNaughton/Safra) è necessaria prima di passare al gioco: su un automa non-deterministico il sistema non può 'scegliere' il ramo futuro senza conoscere gli input futuri dell'ambiente!",
    proofLabUrl: null
  },
  {
    id: "c06-planning-types",
    module: 1,
    chapter: 6,
    chapterTitle: "Cap. 6 · Planning come Model Checking",
    type: "theorem",
    title: "Domini di Planning: Fluenti, Piani Situated / Universal / Conformant",
    prompt: "Distingui fluenti inerziali vs non-inerziali e piani Situated, Universal e Conformant in domini non-deterministici.",
    hint: "Inerziali mantengono il valore se non modificati dall'azione. Situated = da s₀; Universal = da ogni stato; Conformant = osservazione nulla (belief states).",
    steps: [
      "Fluenti inerziali: conservano il proprio valore di verità tra uno stato e il successivo a meno che un'azione non ne modifichi esplicitamente il valore (frame axiom). Non-inerziali: possono cambiare liberamente o dipendono da vincoli derivati.",
      "Situated plan: funzione parziale definita sugli stati raggiungibili da uno stato iniziale fissato s₀.",
      "Universal plan: politica definita sull'intera regione vincente W (indipendente dallo stato iniziale specifico).",
      "Conformant plan: sequenza lineare di azioni (senza feedback/sensori) che garantisce di raggiungere il goal G partendo da un insieme di stati iniziali possibili I₀ (lavora nello spazio dei belief states 2^S)."
    ],
    answer: "Il planning conformante corrisponde essenzialmente alla subset construction applicata a sistemi non-deterministici senza osservabilità.",
    proofLabUrl: null
  },

  // ── ESPANSIONE: MODULO 2 (CAP. 7–15) ───────────────────────────────────────
  {
    id: "c07-mc-vs-other",
    module: 2,
    chapter: 7,
    chapterTitle: "Cap. 7 · Sistemi reattivi, SMV e Fairness",
    type: "theorem",
    title: "Model Checking vs Testing vs Theorem Proving & State Explosion",
    prompt: "Confronta Model Checking, Testing e Theorem Proving in termini di completezza, automazione e limiti (state-space explosion).",
    hint: "Testing = non esaustivo (trova bug, non dimostra assenza); Theorem Proving = infinito ma manuale/semi-automatico; MC = esaustivo e automatico su stati finiti (con controesempi!).",
    steps: [
      "Testing / Simulation: esegue un sottoinsieme finito di tracce; non garantisce la correttezza su tutte le possibili esecuzioni (soprattutto con concorrenza/interleaving).",
      "Theorem Proving (deduttivo): gestisce domini infiniti e parametrizzati, ma richiede guida umana (lemmi, invarianti) e non dà facilmente controesempi.",
      "Model Checking: completamente automatico ed esaustivo su modelli a stati finiti; se la proprietà è violata produce una traccia controesempio concreta.",
      "Limite principale: State-Space Explosion (il numero di stati cresce esponenzialmente col numero di variabili/processi paralleli) → affrontato con OBDD, BMC, astrazione, simmetrie."
    ],
    answer: "Verifica ('are we building the system right?', M ⊨ φ) vs Validazione ('are we building the right system?', adeguatezza della specifica φ al dominio reale).",
    proofLabUrl: null
  },
  {
    id: "c07-smv-async-sync",
    module: 2,
    chapter: 7,
    chapterTitle: "Cap. 7 · Sistemi reattivi, SMV e Fairness",
    type: "theorem",
    title: "Composizione sincrona vs asincrona (`process`) in SMV",
    prompt: "Come modella SMV la composizione sincrona rispetto ai processi asincroni (`process`)? Che ruolo ha la variabile implicita `running`?",
    hint: "Sincrono: tutti i moduli avanzano insieme a ogni tick. Asincrono: esattamente un processo ha `running = TRUE` a ogni passo.",
    steps: [
      "Composizione sincrona (default di `MODULE`): a ogni transizione tutte le assegnazioni `next(x)` di tutte le istanze vengono valutate simultaneamente.",
      "Composizione asincrona (`process m(...)`): a ogni passo viene scelto non-deterministicamente UN solo processo attivo (`running = TRUE`); gli altri congelano le proprie variabili locali (`next(v) = v`).",
      "Rischio dell'asincronia: uno scheduler malevolo può tenere `running = FALSE` per sempre per un processo (starvation).",
      "Soluzione: in NuSMV ogni `process` richiede tipicamente `FAIRNESS running` (Justice) per garantire che venga schedulato infinitamente spesso."
    ],
    answer: "Attenzione in NuSMV: `TRANS` globale vincola sempre tutto il sistema, anche nei modelli con `process`.",
    proofLabUrl: null
  },
  {
    id: "c08-ws1s-stockmeyer",
    module: 2,
    chapter: 8,
    chapterTitle: "Cap. 8 · Logica S1S e Teorema di Büchi",
    type: "complexity",
    title: "WS1S e Teorema di Stockmeyer (complessità non-elementare)",
    prompt: "Cos'è WS1S, come si confronta con S1S/parole finite, e cosa afferma il Teorema di Stockmeyer sulla complessità di S1S/WS1S?",
    hint: "WS1S quantifica solo su insiemi FINITI. Stockmeyer: il problema di decisione è non-elementare (torre di 2^{2^{…}} alta O(n)).",
    steps: [
      "WS1S (Weak S1S): stessa sintassi di S1S, ma i quantificatori del 2° ordine ∃X, ∀X variano solo su sottoinsiemi FINITI di ℕ.",
      "Versione su parole finite (Büchi): un linguaggio su Σ* è regolare ⟺ è definibile in S1S (o WS1S) interpretato su domini finiti {0, …, |w|−1}.",
      "Decidibilità: sia S1S che WS1S sono decidibili (per riduzione ad automi).",
      "Teorema di Stockmeyer: la complessità temporale/spaziale di S1S e WS1S (e persino di FO[<] con stelle o alternanze) è NON-ELEMENTARE — nessuna torre di esponenziali di altezza fissa Tower_k(n) basta, perché ogni alternanza di ¬ e ∃ nella formula aggiunge un livello esponenziale (subset construction)."
    ],
    answer: "Ecco perché in pratica per la verifica si preferisce LTL (PSPACE-complete) o CTL (PTIME) invece di S1S!",
    proofLabUrl: null
  },
  {
    id: "c08-dba-landweber",
    module: 2,
    chapter: 8,
    chapterTitle: "Cap. 8 · Logica S1S e Teorema di Büchi",
    type: "theorem",
    title: "Caratterizzazione dei DBA (Limite superiore W^→)",
    prompt: "Quali linguaggi ω-regolari sono riconoscibili da un Deterministic Büchi Automaton (DBA)? Definisci W^→ e mostra la caratterizzazione.",
    hint: "Un DBA può riconoscere esattamente i linguaggi della forma W^→ = {w ∈ Σ^ω | infiniti prefissi di w stanno in W} per un linguaggio regolare W ⊆ Σ*.",
    steps: [
      "Definizione di limite superiore: dato W ⊆ Σ*, W^→ = {w ∈ Σ^ω | ∃∞ i ∈ ℕ tali che w[0..i-1] ∈ W}.",
      "(⇒) Se L = L(D) per un DBA D = (Q, Σ, δ, q₀, F), prendi W = L_*(D) (lo stesso automa D letto come DFA su parole finite!): un run infinito su D visita F infinite volte ⟺ infiniti prefissi finiti terminano in F ⟺ w ∈ W^→.",
      "(⇐) Se L = W^→ con W regolare, prendi il DFA minimo D_W per W: letto come DBA, accetta esattamente W^→.",
      "Conseguenza topologica: i linguaggi DBA sono esattamente gli insiemi G_δ (intersezione numerabile di aperti) tra gli ω-regolari."
    ],
    answer: "Usando questa caratterizzazione, si vede subito perché (a+b)* b^ω non è DBA: non è limite superiore di alcun linguaggio di prefissi finiti.",
    proofLabUrl: null
  },
  {
    id: "c09-det-conditions",
    module: 2,
    chapter: 9,
    chapterTitle: "Cap. 9 · Automi deterministici e Star-Free",
    type: "theorem",
    title: "Condizioni deterministiche: DBA vs DMA vs DRA vs DPA",
    prompt: "Definisci le condizioni di accettazione deterministica Muller (DMA), Rabin (DRA) e Parity (DPA) e spiega perché hanno tutte la stessa espressività degli NBA.",
    hint: "DMA: Inf(ρ) ∈ F (famiglia di insiemi). DRA: ∃i (Inf(ρ) ∩ E_i = ∅ ∧ Inf(ρ) ∩ F_i ≠ ∅). DPA: min(c(Inf(ρ))) pari.",
    steps: [
      "DBA: Inf(ρ) ∩ F ≠ ∅ (strettamente più debole: non chiuso per complemento).",
      "DMA (Muller): F ⊆ 2^Q; accetta se Inf(ρ) ∈ F (chiuso per complemento prendendo 2^Q \\ F).",
      "DRA (Rabin): Ω = {(E₁, F₁), …, (E_k, F_k)}; accetta se ∃i tale che Inf(ρ) ∩ E_i = ∅ ∧ Inf(ρ) ∩ F_i ≠ ∅.",
      "DPA (Parity): priorità c: Q → {0, …, d}; accetta se min{c(q) | q ∈ Inf(ρ)} è pari (equivalente a max pari).",
      "Equivalenza espressiva: DBA ⊊ DMA ≡ DRA ≡ DPA ≡ NBA (via McNaughton/Safra e LAR)."
    ],
    answer: "DPA è particolarmente comodo per i giochi di sintesi perché ammette strategie posizionali (senza memoria!), a differenza di DMA.",
    proofLabUrl: null
  },
  {
    id: "c09-dma-char",
    module: 2,
    chapter: 9,
    chapterTitle: "Cap. 9 · Automi deterministici e Star-Free",
    type: "theorem",
    title: "Lemma di caratterizzazione dei DMA e proprietà aperiodica",
    prompt: "Cos'è un ciclo essenziale / SCC accettante in un DMA, e cosa significa che un linguaggio Star-Free ha monoide sintattico aperiodico?",
    hint: "In un DMA, Inf(ρ) è sempre una SCC (sottografo fortemente connesso). Per Star-Free: ∃k tale che ∀u, u^k ~_L u^{k+1}.",
    steps: [
      "Proprietà strutturale di Inf(ρ) in un automa finito: per ogni run ρ, l'insieme Inf(ρ) forma sempre una sottocomponente fortemente connessa (SCC) raggiungibile del grafo delle transizioni.",
      "Quindi in un DMA solo gli elementi di F che sono SCC raggiungibili contribuiscono effettivamente a L(M).",
      "Proprietà aperiodica (Schützenberger / McNaughton–Papert): un linguaggio regolare L è Star-Free ⟺ il suo monoide sintattico è aperiodico (senza gruppi non banali), ovvero ∃k ≥ 1 tale che ∀x, u, v ∈ Σ*: x u^k v ∈ L ⟺ x u^{k+1} v ∈ L.",
      "Esempio intuitivo: (aa)* viola l'aperiodicità perché a^k ∈ (aa)* cambia parità con k+1 per ogni k!"
    ],
    answer: "L'aperiodicità è l'equivalente algebrico dell'impossibilità di contare modulo p in FO[<] e in LTL.",
    proofLabUrl: "/proofs/chapter-09/mcnaughton-papert.html"
  },
  {
    id: "c10-tree-basics-emptiness",
    module: 2,
    chapter: 10,
    chapterTitle: "Cap. 10 · Linguaggi e automi ad alberi",
    type: "proof",
    title: "Alberi finiti: chiusura booleana e decidibilità del vuoto per NBTA/DBTA",
    prompt: "Come si dimostra che i linguaggi regolari di alberi finiti sono chiusi per unione, intersezione e complemento, e che il vuoto è decidibile?",
    hint: "Grazie alla determinizzazione Bottom-Up (DBTA), il complemento scambia F con Q \\ F; l'intersezione usa il prodotto; il vuoto usa marcatura bottom-up dalle foglie alla radice.",
    steps: [
      "Chiusura booleana: Unione e Intersezione si fanno con automa prodotto su NBTA/DBTA; il Complemento si fa su un DBTA completo scambiando F con Q \\ F.",
      "Decidibilità del vuoto (NBTA): calcola per punto fisso l'insieme Reach ⊆ Q degli stati producibili da almeno un sottoalbero finito.",
      "Base: q ∈ Reach se esiste foglia 'a' con a → q. Passo: se q₁,…,q_K ∈ Reach e f(q₁,…,q_K) → q, aggiungi q a Reach.",
      "L(A) ≠ ∅ ⟺ Reach ∩ F ≠ ∅. Tempo polinomiale nella dimensione dell'automa!"
    ],
    answer: "Dal vuoto e dalla chiusura booleana segue immediatamente la decidibilità di inclusione, equivalenza e di WS2S.",
    proofLabUrl: "/proofs/chapter-10/tree-automata-determinization.html"
  },
  {
    id: "c10-ws2s-vs-s2s",
    module: 2,
    chapter: 10,
    chapterTitle: "Cap. 10 · Linguaggi e automi ad alberi",
    type: "theorem",
    title: "WS2S vs S2S: alberi finiti vs alberi infiniti",
    prompt: "Confronta WS2S (Weak S2S) e S2S in termini di modelli, automi corrispondenti e decidibilità.",
    hint: "WS2S quantifica su insiemi FINITI di nodi nell'albero binario infinito (equivalente a DBTA/NBTA su alberi finiti). S2S quantifica su insiemi arbitrari (equivalente a Rabin Tree Automata).",
    steps: [
      "Struttura dell'albero binario infinito: dominio {0, 1}*, successori sinistro x0 e destro x1.",
      "WS2S: quantificatori del 2° ordine ristretti a insiemi finiti; ogni insieme finito è contenuto in un prefisso-chiuso albero finito → traduzione in DBTA/NBTA (senza bisogno di Rabin!).",
      "S2S: quantificatori del 2° ordine su sottoinsiemi arbitrari (anche rami infiniti) → traduzione in Rabin Tree Automata (RTA).",
      "Poiché gli RTA sono chiusi per proiezione e complemento (Teorema di Complementazione di Rabin) e hanno vuoto decidibile (Teorema di Decidibilità di Rabin), sia WS2S che S2S sono decidibili (ma non-elementari)."
    ],
    answer: "Ricorda: i Büchi Tree Automata NON bastano per S2S perché non sono chiusi per complemento su alberi infiniti!",
    proofLabUrl: null
  },
  {
    id: "c11-ltl-syntax-semantics",
    module: 2,
    chapter: 11,
    chapterTitle: "Cap. 11 · Linear Temporal Logic (LTL)",
    type: "theorem",
    title: "Sintassi, semantica di LTL e dualità Until (U) / Release (R)",
    prompt: "Scrivi la semantica di π, i ⊨ φ per X, U, R, F, G e dimostra la dualità tra Until e Release.",
    hint: "¬(φ U ψ) ≡ (¬φ) R (¬ψ). Ricorda: Release NON richiede che ψ smetta mai di essere vero (weak until!).",
    steps: [
      "Next: π, i ⊨ Xφ ⟺ π, i+1 ⊨ φ.",
      "Until: π, i ⊨ φ U ψ ⟺ ∃j ≥ i tale che π, j ⊨ ψ e ∀k ∈ [i, j-1], π, k ⊨ φ.",
      "Derivati: Fφ ≡ true U φ; Gφ ≡ ¬F¬φ.",
      "Release: π, i ⊨ φ R ψ ⟺ ∀j ≥ i (se ∀k ∈ [i, j-1] π, k ⊭ φ, allora π, j ⊨ ψ) — cioè ψ deve valere almeno fino al primo istante in cui vale φ (incluso), o per sempre se φ non vale mai.",
      "Dualità: ¬(φ U ψ) ≡ (¬φ) R (¬ψ) e ¬(φ R ψ) ≡ (¬φ) U (¬ψ), che permette la Forma Normale Negata (NNF) in tempo lineare!"
    ],
    answer: "La NNF con X, U, R è fondamentale sia per i tableau che per il Bounded Model Checking (dove le negazioni vengono spinte fino alle proposizioni atomiche).",
    proofLabUrl: null
  },
  {
    id: "c11-ltl-non-definable",
    module: 2,
    chapter: 11,
    chapterTitle: "Cap. 11 · Linear Temporal Logic (LTL)",
    type: "counterexample",
    title: "Cosa NON può esprimere LTL: conteggio modulare vs alternanza",
    prompt: "Perché LTL non può esprimere 'p vale in tutte le posizioni pari' ((p · ¬p)^ω), mentre può esprimere l'alternanza se p cambia valore?",
    hint: "Per Kamp, LTL ≡ FO[<] ≡ Star-Free. (aa)* non è aperiodico! Invece se p alterna con ¬p (p ∧ X¬p), è esprimibile localmente.",
    steps: [
      "Linguaggio L_pari = {w ∈ {p, ¬p}^ω | p vale esattamente alle posizioni pari 0, 2, 4, …}: richiede di contare modulo 2, ma per Kamp + McNaughton–Papert LTL esprime solo linguaggi aperiodici (FO[<]).",
      "Attenzione alla distinzione sottile del corso: 'p vale alle posizioni pari' sul singolo simbolo a (cioè (aa)^ω se non c'è distinzione tra posizioni pari e dispari sui simboli!) vs 'p e ¬p si alternano' (p ∧ G(p → X¬p) ∧ G(¬p → Xp)).",
      "L'alternanza su {p, ¬p} È esprimibile in LTL perché il cambio di lettera rende osservabile la parità localmente!",
      "Ciò che LTL non può esprimere è '(a·a)^ω' (o 'p vale alle posizioni pari indipendentemente dai simboli nelle posizioni dispari', es. (Σ·{p})^ω)."
    ],
    answer: "Domanda trabocchetto tipica dell'orale! Distingui bene tra alternanza osservabile e conteggio puro modulo 2 su alfabeto qualsiasi.",
    proofLabUrl: "/proofs/chapter-11/kamp-theorem.html"
  },
  {
    id: "c11-ltlp-succinctness",
    module: 2,
    chapter: 11,
    chapterTitle: "Cap. 11 · Linear Temporal Logic (LTL)",
    type: "theorem",
    title: "Connection Lemma, LTL+P e Succinctness rispetto a LTL",
    prompt: "Cosa dice il Connection Lemma (e la separazione di Gabbay) per LTL+P, e perché LTL+P è molto più succinta di LTL?",
    hint: "In LTL+P con Yesterday (Y) e Since (S) puoi scrivere 'se p accade, allora q è accaduto prima' in O(1), mentre in solo futuro devi enumerare o annidare.",
    steps: [
      "LTL+P aggiunge operatori di passato: Yesterday (Yφ: i > 0 e π, i-1 ⊨ φ) e Since (φ S ψ).",
      "Separazione di Gabbay: ogni formula LTL+P è equivalente a una combinazione booleana di formule pure di passato e pure di futuro. Valutata all'istante iniziale i = 0, le formule pure di passato si riducono a costanti booleane ⇒ LTL+P ≡ LTL in espressività.",
      "Succinctness: tradurre una formula LTL+P in una formula LTL equivalente può causare un blow-up (esponenziale / non-elementare), mentre la traduzione diretta di LTL+P in GNBA costa comunque solo 2^{O(|φ|)}!"
    ],
    answer: "Quindi in verifica conviene tradurre direttamente LTL+P in automi di Büchi piuttosto che eliminare prima il passato sintatticamente.",
    proofLabUrl: null
  },
  {
    id: "c12-scc-counterexample",
    module: 2,
    chapter: 12,
    chapterTitle: "Cap. 12 · LTL Model Checking e Fairness",
    type: "theorem",
    title: "Criterio delle SCC accettanti e confronto Nested-DFS vs Tarjan",
    prompt: "Enuncia il criterio delle SCC accettanti per il prodotto K × A_{¬φ} e spiega come si trovano i controesempi in LTL Model Checking.",
    hint: "Un cammino infinito accettante esiste ⟺ esiste una SCC non banale raggiungibile che interseca F (o ogni F_i nel caso di GNBA).",
    steps: [
      "Criterio SCC: su un grafo finito, K × A_{¬φ} ha un run accettante ⟺ esiste una SCC raggiungibile C (con almeno un arco, cioè non banale) tale che C ∩ F_i ≠ ∅ per ogni insieme di accettazione F_i.",
      "Dimostrazione: (⇒) Inf(ρ) è contenuto in una SCC non banale raggiungibile; (⇐) visitando ciclicamente tutti i nodi di C si visitano tutti gli F_i infinite volte.",
      "Algoritmi: (1) Tarjan per SCC (tempo lineare O(|V| + |E|)); (2) Nested-DFS (Courcoubetis et al.) per NBA singoli (spazio ancora più ridotto on-the-fly)."
    ],
    answer: "Per GNBA con k componenti di accettazione, Tarjan su una singola passata gestisce direttamente la condizione ∀i (C ∩ F_i ≠ ∅) senza dover moltiplicare gli stati per k.",
    proofLabUrl: "/proofs/chapter-12/ltl-model-checking.html"
  },
  {
    id: "c13-ctl-syntax-complexity",
    module: 2,
    chapter: 13,
    chapterTitle: "Cap. 13 · CTL e Symbolic Model Checking",
    type: "complexity",
    title: "CTL vs CTL*: sintassi e complessità (MC vs Satisfiability)",
    prompt: "Qual è la restrizione sintattica di CTL rispetto a CTL*? Quali sono le complessità di Model Checking e Satisfiability per CTL?",
    hint: "In CTL ogni operatore temporale (X, U, F, G) deve essere immediatamente preceduto da un quantificatore di cammino (E o A). MC è PTIME, Satisfiability è EXPTIME-complete!",
    steps: [
      "CTL*: distingue formule di stato (valutate in s) e formule di cammino (valutate su π). I quantificatori E, A trasformano path-formulae in state-formulae.",
      "Restrizione CTL: i quantificatori E, A possono apparire solo accoppiati direttamente a un singolo operatore temporale (EX, AX, EF, AF, EG, AG, EU, AU).",
      "Model Checking CTL: O(|K| · |φ|) (PTIME lineare!) grazie alla valutazione bottom-up delle sottoformule tramite punti fissi o etichettatura del grafo.",
      "Satisfiability CTL: EXPTIME-complete (più difficile di LTL satisfiability che è PSPACE-complete, perché i modelli sono alberi ramificati!)."
    ],
    answer: "Confronto da ricordare: LTL MC = PSPACE-complete, LTL Sat = PSPACE-complete; CTL MC = PTIME, CTL Sat = EXPTIME-complete.",
    proofLabUrl: null
  },
  {
    id: "c13-obdd-operations",
    module: 2,
    chapter: 13,
    chapterTitle: "Cap. 13 · CTL e Symbolic Model Checking",
    type: "theorem",
    title: "Operazioni su OBDD: Apply, Restrict e Quantificazione Esistenziale",
    prompt: "Come si calcolano su OBDD: (1) f ⊕ g (`Apply`), (2) f|_{x=b} (`Restrict`), (3) ∃x. f, e perché servono per calcolare Pre_∃(Z)?",
    hint: "Apply ricorre per espansione di Shannon usando memoization (O(|G₁|·|G₂|)). Quantificazione: ∃x. f = f|_{x=0} ∨ f|_{x=1}.",
    steps: [
      "Apply(⊕, B₁, B₂): espansione di Shannon sulla variabile minima tra le due radici con memoization (dynamic programming) → costo O(|B₁| · |B₂|).",
      "Restrict(B, x = b): sostituisce ogni nodo di variabile x con il suo figlio b-esimo (poi ri-riduce l'OBDD).",
      "Quantificazione esistenziale: ∃x. f = Restrict(f, x=0) ∨ Restrict(f, x=1) (per un insieme di variabili X = {x₁,…,x_k}, si applica in sequenza).",
      "Calcolo simbolico di Pre_∃(Z): Pre_∃(Z)(x) = ∃x'. (R(x, x') ∧ Z(x')), interamente espresso tramite Apply e Restrict su OBDD!"
    ],
    answer: "Un trucco pratico fondamentale per tenere piccoli gli OBDD della relazione di transizione R(x, x') è intercalare le variabili correnti e prossime nell'ordinamento: x₁ < x₁' < x₂ < x₂' < …",
    proofLabUrl: null
  },
  {
    id: "c14-approx-myhill",
    module: 2,
    chapter: 14,
    chapterTitle: "Cap. 14 · Learning di linguaggi regolari (L*)",
    type: "theorem",
    title: "Approssimazione ~_{L,T} e costruzione del DFA candidato in L*",
    prompt: "Definisci l'equivalenza approssimata ~_{L,T} rispetto a un insieme di test T e spiega come da una tabella T-minima e T-completa si costruisce il DFA candidato.",
    hint: "u ~_{L,T} v ⟺ ∀t ∈ T (ut ∈ L ⟺ vt ∈ L). Il DFA ha stati Q = S, δ(s, a) = s' con row(s·a) = row(s').",
    steps: [
      "Definizione: u ~_{L,T} v ⟺ ∀t ∈ T (ut ∈ L ⟺ vt ∈ L). È sempre un'equivalenza di indice finito (al più 2^{|T|}) che approssima ~_L dall'alto (~_L raffina ~_{L,T}).",
      "DFA candidato A = (S, Σ, δ, ε, F) quando la tabella è T-minima e T-completa:",
      "  • Q = S (i rappresentanti delle righe, con ε ∈ S).",
      "  • δ(s, a) = unico s' ∈ S tale che row(s·a) = row(s') (esistenza garantita da T-completezza; unicità da T-minimalità).",
      "  • F = {s ∈ S | Table(s, ε) = 1} (ben definito poiché ε ∈ T).",
      "Correttezza locale: A è sempre consistente con tutte le celle della tabella di osservazione attuale."
    ],
    answer: "Se il teacher risponde OK a EQ(A), allora ~_{L,T} ha raggiunto esattamente ~_L e A è isomorfo al DFA minimo di L.",
    proofLabUrl: "/proofs/chapter-14/angluin-learning.html"
  },
  {
    id: "c15-dolev-yao-security",
    module: 2,
    chapter: 15,
    chapterTitle: "Cap. 15 · Verifica di protocolli di sicurezza con Tamarin",
    type: "theorem",
    title: "Attaccante Dolev–Yao, Secrecy e Authentication in Tamarin",
    prompt: "Come viene modellato l'attaccante Dolev–Yao in Tamarin e come si formalizzano Secrecy e Authentication (Injective Agreement) come trace formulas?",
    hint: "L'attaccante controlla la rete (`In`/`Out` e fatto persistente `!K(m)`). Secrecy: se `Secret(m)` allora mai `K(m)`. Injective Agreement: ogni `Commit` corrisponde a un `Running` distinto.",
    steps: [
      "Modello Dolev–Yao: la rete è pubblica (`Out(m)` aggiunge conoscenza all'attaccante; `In(m)` richiede `!K(m)`), e l'attaccante ha regole di deduzione algebrica (es. da `!K(enc(m,k))` e `!K(k)` deduce `!K(m)`, più generazione di valori freschi).",
      "Secrecy lemma: `All m #i. Secret(m) @ #i ==> not (Ex #j. K(m) @ #j)` (nessuna traccia può esporre m alla conoscenza dell'attaccante).",
      "Non-injective Agreement (Authentication): `All a b t #i. Commit(a,b,t) @ #i ==> Ex #j. Running(b,a,t) @ #j & #j < #i`.",
      "Injective Agreement (anti-replay): aggiunge che non esistano due `Commit` distinti `#i` e `#i2` sullo stesso `t` associati a un solo `Running` (unicità temporale `#i = #i2`)."
    ],
    answer: "Senza il requisito di iniettività, un protocollo vulnerabile ad attacchi di replay può comunque soddisfare la non-injective authentication!",
    proofLabUrl: null
  },

  // ── RIFINITURA FINALE (6 CARTE CHIAVE PER L'ORALE) ────────────────────────
  {
    id: "c04-persistence-merge",
    module: 1,
    chapter: 4,
    chapterTitle: "Cap. 4 · Complementazione di linguaggi ω-regolari",
    type: "proof",
    title: "Persistenza della fusione (~_α) e indice finito",
    prompt: "Definisci la relazione di fusione eventuale su posizioni k ~_α k' per un'ω-parola α, dimostra la persistenza della fusione e prova che ~_α ha indice finito.",
    hint: "Se α(k, m) ≡ α(k', m), moltiplicando a destra per α(m, m') la congruenza preserva l'uguaglianza! Per l'indice finito, usa il principio dei cassetti su r+1 posizioni.",
    steps: [
      "Fusione al passo m: k ~_{α,m} k' se m > max(k, k') e α(k, m) ≡ α(k', m) (stessa matrice M ∈ {0,1,2}^{Q×Q}). Fusione eventuale: k ~_α k' se ∃m con k ~_{α,m} k'.",
      "Persistenza (merging cannot be broken): per m' ≥ m, α(k, m') = α(k, m)·α(m, m') e α(k', m') = α(k', m)·α(m, m'). Poiché ≡ è una congruenza (prodotto di matrici), l'uguaglianza si conserva per ogni m' ≥ m.",
      "Transitività di ~_α: se k ~_α k' al passo m₁ e k' ~_α k'' al passo m₂, per persistenza entrambe valgono al passo m = max(m₁, m₂), da cui k ~_α k''.",
      "Indice finito (≤ r = index(≡)): se esistessero r+1 posizioni a due a due non fuse, preso m maggiore di tutte, gli r+1 segmenti α(p_i, m) cadrebbero in sole r classi di ≡; per i cassetti due coincidono, quindi si fondono in m (contraddizione!)."
    ],
    answer: "Dall'indice finito di ~_α segue subito l'esistenza di una classe infinita di posizioni che si fondono tutte a coppie, permettendo di estrarre la decomposizione U·V^ω.",
    proofLabUrl: "/proofs/chapter-04/ramsey-decomposition.html"
  },
  {
    id: "c05-automaton-to-game",
    module: 1,
    chapter: 5,
    chapterTitle: "Cap. 5 · Sintesi e giochi infiniti",
    type: "theorem",
    title: "Automaton-to-Game e Weak Muller vs Full Muller",
    prompt: "Come si costruisce l'arena di gioco a partire da una specifica deterministica su (I × O)^ω? Qual è la differenza tra condizione Weak Muller e Full Muller?",
    hint: "In ogni passo, prima l'Ambiente sceglie i ∈ I (stato (q, i)), poi il Sistema sceglie o ∈ O (nuovo stato δ(q, (i,o))). Weak Muller guarda l'insieme di TUTTI gli stati visitati Occ(ρ), non solo Inf(ρ).",
    steps: [
      "Automaton-to-Game: dato un automa deterministico D con stati Q su alfabeto I × O, costruisci l'arena con V₀ = Q × I (turno Sistema: sceglie o ∈ O e va in δ(q, (i,o)) ∈ V₁) e V₁ = Q (turno Ambiente: sceglie i ∈ I e va in (q, i) ∈ V₀).",
      "Weak Muller condition: una partita ρ vince se Occ(ρ) ∈ F (insieme degli stati visitati ALMENO una volta), anziché Inf(ρ) ∈ F (Full Muller).",
      "Complessità della memoria: Weak Muller è molto più semplice (basta ricordare sottoinsiemi di V già visitati, memoria 2^{|V|} senza permutazioni), mentre Full Muller richiede il Latest Appearance Record (LAR, memoria O(|V|!))."
    ],
    answer: "Entrambe le condizioni determinano giochi decisi con strategie a memoria finita (trasduttori di Mealy).",
    proofLabUrl: null
  },
  {
    id: "c08-s1s-projection",
    module: 2,
    chapter: 8,
    chapterTitle: "Cap. 8 · Logica S1S e Teorema di Büchi",
    type: "proof",
    title: "Lemma di Proiezione e atomi in S1S: perché serve il non-determinismo",
    prompt: "Descrivi la costruzione degli NBA per gli atomi di S1S (es. Succ(X, Y) e Singleton(X)) e dimostra il Lemma di Proiezione per ∃X_i. Φ.",
    hint: "La proiezione cancella il bit i-esimo dalle etichette degli archi lasciando intatti stati e transizioni: questo crea scelte multiple sullo stesso simbolo!",
    steps: [
      "Singleton(X): 2 stati — q₀ cicla su 0, passa su 1 a q₁ ∈ F che cicla solo su 0 (garantisce esattamente un 1 nella traccia di X).",
      "Succ(X, Y) (ovvero y = s(x)): 3 stati — q₀ cicla su 00, legge 10 → q₁, poi subito 01 → q₂ ∈ F, poi cicla su 00.",
      "Lemma di Proiezione: dato NBA A su {0,1}^n per Φ, ottieni A' su {0,1}^{n-1} per ∃X_i. Φ mantenendo identici Q, Q₀, F e cancellando il bit i-esimo da ogni etichetta (b₁,…,b_n) → (b₁,…,b_{i-1},b_{i+1},…,b_n).",
      "Correttezza: α' ha un run accettante in A' ⟺ si può ripristinare una sequenza di bit i-esimi (cioè un insieme testimone P_i ⊆ ℕ) che dà un run accettante in A."
    ],
    answer: "Nota fondamentale: cancellando un bit, due archi distinti (es. 11 e 10) collidono su 1, trasformando un automa deterministico in un NBA non-deterministico!",
    proofLabUrl: "/proofs/chapter-08/s1s-buchi.html"
  },
  {
    id: "c10-kleene-trees",
    module: 2,
    chapter: 10,
    chapterTitle: "Cap. 10 · Linguaggi e automi ad alberi",
    type: "theorem",
    title: "Concatenazione ad alberi, Star e Teorema di Kleene per alberi finiti",
    prompt: "Come si definiscono concatenazione (t ·_a T') e Kleene Star su alberi finiti, e cosa afferma il Teorema di Kleene per alberi?",
    hint: "La concatenazione sostituisce le foglie etichettate con un segnaposto 'a' tramite alberi di T'. Kleene per alberi: RegTree ⟺ NBTA.",
    steps: [
      "Concatenazione t ·_a L: sostituisce ogni occorrenza della foglia 'a' in t con un albero scelto in L (in modo indipendente per ogni foglia 'a'!).",
      "Tree Kleene Star L^{*,a}: unione iterata L^{0,a} ∪ L^{1,a} ∪ … dove ogni passo sostituisce le foglie 'a' con altri alberi di L (crescita di frontiera).",
      "Teorema di Kleene per alberi finiti: un linguaggio di alberi finiti è definibile tramite espressioni regolari ad alberi (atomi, ∪, ·_a, ^{*,a}) se e solo se è riconoscibile da un NBTA (o DBTA / NTTA)."
    ],
    answer: "Attenzione: a differenza delle parole, un singolo albero può contenere più foglie 'a', ciascuna sostituita indipendentemente; è per questo che i DTTA non riescono a gestire il non-determinismo coordinato dal basso.",
    proofLabUrl: null
  },
  {
    id: "c12-fairness-state-vs-trans",
    module: 2,
    chapter: 12,
    chapterTitle: "Cap. 12 · LTL Model Checking e Fairness",
    type: "theorem",
    title: "Potatura iterativa dell'Adequate Subgraph (Justice & Compassion)",
    prompt: "Nell'algoritmo diretto Manna–Pnueli, perché non basta controllare le SCC una sola volta quando si applica Compassion?",
    hint: "Se in una SCC S una transizione τ viola Compassion (abilitata in un nodo ma mai presa), rimuovere gli archi o i nodi incriminati può spezzare S in sotto-SCC più piccole!",
    steps: [
      "Per Justice: se τ è abilitata ovunque in S e mai presa in S, l'intera SCC S (e ogni sua sotto-SCC!) continuerebbe ad avere τ abilitata ovunque e mai presa, quindi S va semplicemente scartata.",
      "Per Compassion: τ viola Compassion in S se è abilitata in ALMENO un nodo di S e mai presa in S.",
      "Se eliminiamo da S i nodi in cui τ è abilitata (per cercare sotto-SCC che rispettino Compassion senza prendere τ), il sottografo risultante può perdere la connessione forte e spezzarsi in più sotto-SCC!",
      "Di conseguenza l'algoritmo deve ricalcolare le SCC sul grafo potato e ripetere la verifica di Fulfilling + Justice + Compassion fino al punto fisso."
    ],
    answer: "Una volta raggiunto il punto fisso, resta esattamente l'Adequate Subgraph: non vuoto ⟺ esiste un controesempio valido e fair.",
    proofLabUrl: null
  },
  {
    id: "c14-lstar-progress",
    module: 2,
    chapter: 14,
    chapterTitle: "Cap. 14 · Learning di linguaggi regolari (L*)",
    type: "proof",
    title: "Perché aggiungere i suffissi di w in L* forza una scissione di stati",
    prompt: "Dimostra il lemma chiave di terminazione di L*: se EQ(A) restituisce un controesempio w, aggiungere suffixes(w) a T obbliga a scoprire almeno un nuovo stato in S.",
    hint: "Usa la successione delle parole ibride s_i · t_i dove s_i = δ̂(ε, w[1..i]) ∈ S e t_i = w[i+1..k] ∈ suffixes(w).",
    steps: [
      "Sia w = a₁…a_k il controesempio (w ∈ L ⟺ w ∉ L(A)). Definisci t_i = a_{i+1}…a_k (suffissi in T') e s_i = δ̂_A(q_ε, a₁…a_i) ∈ S (con s₀ = ε).",
      "Osserva gli estremi: s₀·t₀ = ε·w = w, mentre s_k·t_k = s_k·ε = s_k. Poiché s_k ∈ F_A ⟺ s_k ∈ L, e A sbaglia su w, segue che (w ∈ L) ≠ (s_k ∈ L), cioè (s₀t₀ ∈ L) ≠ (s_kt_k ∈ L)!",
      "Assumi per assurdo che la tabella resti T'-completa con lo stesso S. Allora ∀i, row_{T'}(s_i·a_{i+1}) = row_{T'}(s_{i+1}) (perché δ_A(s_i, a_{i+1}) = s_{i+1}).",
      "Scegliendo la colonna t_{i+1} ∈ T' segue s_i a_{i+1} t_{i+1} ∈ L ⟺ s_{i+1} t_{i+1} ∈ L, cioè s_i t_i ∈ L ⟺ s_{i+1} t_{i+1} ∈ L per ogni i.",
      "Per induzione da i = 0 a k si otterrebbe s₀t₀ ∈ L ⟺ s_kt_k ∈ L, contraddizione! Quindi almeno una riga s_i·a_{i+1} non è più in S e viene promossa a nuovo stato."
    ],
    answer: "Poiché |S| ≤ n_min (Myhill–Nerode), servono al più n_min − 1 controesempi per convergere esattamente al DFA minimo!",
    proofLabUrl: "/proofs/chapter-14/angluin-learning.html"
  }
];
