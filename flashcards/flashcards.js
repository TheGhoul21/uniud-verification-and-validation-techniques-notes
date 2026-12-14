(function () {
  const STORAGE_KEY = "vvt_flashcards_sm2_v1";
  const DAY_MS = 24 * 60 * 60 * 1000;

  const TYPE_LABELS = {
    proof: "Dimostrazione",
    theorem: "Teorema / Definizione",
    counterexample: "Controesempio",
    complexity: "Complessità / Riduzioni"
  };

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function defaultRecord() {
    return { reps: 0, interval: 0, ease: 2.5, lapses: 0, due: 0 };
  }

  // Real SM-2 algorithm (quality: 1=Again, 2=Hard, 3=Good, 4=Easy)
  function scheduleSM2(rec, quality, now) {
    const r = { ...defaultRecord(), ...rec };
    const qMap = { 1: 1, 2: 3, 3: 4, 4: 5 };
    const q = qMap[quality] || 4;

    if (q < 3) {
      r.reps = 0;
      r.interval = 0;
      r.lapses += 1;
      r.due = now + 10 * 60 * 1000; // 10 min retry
    } else {
      if (r.reps === 0) r.interval = 1;
      else if (r.reps === 1) r.interval = 6;
      else r.interval = Math.round(r.interval * r.ease);

      if (quality === 2) r.interval = Math.max(1, Math.round(r.interval * 0.8));
      if (quality === 4) r.interval = Math.max(2, Math.round(r.interval * 1.3));

      r.reps += 1;
      r.ease = Math.max(1.3, r.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
      r.due = now + r.interval * DAY_MS;
    }
    return r;
  }

  function formatInterval(days) {
    if (days <= 0) return "10 min";
    if (days === 1) return "1 giorno";
    return `${days} giorni`;
  }

  function previewIntervals(rec, now) {
    return [1, 2, 3, 4].map((q) => {
      const next = scheduleSM2(rec, q, now);
      return formatInterval(next.interval);
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatRichText(s) {
    let out = escapeHtml(s);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\^\{([^{}]+)\}/g, "<sup>$1</sup>");
    out = out.replace(/_\{([^{}]+)\}/g, "<sub>$1</sub>");
    out = out.replace(/\^([ωcknmr0-9+])/g, "<sup>$1</sup>");
    out = out.replace(/_([a-zA-Z0-9αβφ∃∀∪∩])/g, "<sub>$1</sub>");
    return out;
  }

  function typesetMath(el) {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise([el]).catch(() => {});
    }
  }

  function init() {
    const root = document.getElementById("vvt-flashcards-app");
    if (!root || !window.VVT_FLASHCARDS) return;

    const cards = window.VVT_FLASHCARDS;
    let state = loadState();
    let filterModule = "all";
    let filterChapter = "all";
    let filterType = "all";
    let studyMode = "due"; // "due" | "cram"
    let cramIndex = 0;
    let showHint = false;
    let revealedSteps = 0;
    let showFull = false;

    const chapters = Array.from(
      new Map(cards.map((c) => [c.chapter, c.chapterTitle])).entries()
    ).sort((a, b) => a[0] - b[0]);

    function getFilteredCards() {
      return cards.filter((c) => {
        if (filterModule !== "all" && String(c.module) !== filterModule) return false;
        if (filterChapter !== "all" && String(c.chapter) !== filterChapter) return false;
        if (filterType !== "all" && c.type !== filterType) return false;
        return true;
      });
    }

    function getQueue() {
      const now = Date.now();
      const filtered = getFilteredCards();
      if (studyMode === "cram") return filtered;
      return filtered
        .filter((c) => (state[c.id]?.due || 0) <= now)
        .sort((a, b) => (state[a.id]?.due || 0) - (state[b.id]?.due || 0));
    }

    function resetReveal() {
      showHint = false;
      revealedSteps = 0;
      showFull = false;
    }

    function render() {
      const now = Date.now();
      const filtered = getFilteredCards();
      const dueCount = filtered.filter((c) => (state[c.id]?.due || 0) <= now).length;
      const masteredCount = filtered.filter((c) => (state[c.id]?.interval || 0) >= 6).length;
      const seenCount = filtered.filter((c) => (state[c.id]?.reps || 0) > 0 || (state[c.id]?.lapses || 0) > 0).length;

      const queue = getQueue();
      const current = studyMode === "cram"
        ? (queue.length ? queue[cramIndex % queue.length] : null)
        : (queue[0] || null);

      const chapterOptions = chapters
        .map(([num, title]) => `<option value="${num}" ${filterChapter === String(num) ? "selected" : ""}>${escapeHtml(title)}</option>`)
        .join("");

      let cardHtml = "";
      if (!current) {
        cardHtml = `
          <div class="fc-empty">
            <h3>Nessuna carta in scadenza per questo filtro!</h3>
            <p>Hai completato tutte le revisioni SM-2 previste ora. Puoi cambiare filtro oppure passare alla modalità <strong>Ripasso libero (tutte)</strong>.</p>
            <button class="fc-btn fc-btn--primary" id="fc-switch-cram">Passa a Ripasso libero</button>
          </div>
        `;
      } else {
        const rec = state[current.id] || defaultRecord();
        const intervals = previewIntervals(rec, now);
        const totalSteps = current.steps.length;
        const visibleSteps = showFull ? totalSteps : revealedSteps;

        const stepsHtml = visibleSteps > 0
          ? `<ol class="fc-steps">${current.steps.slice(0, visibleSteps).map((s) => `<li>${formatRichText(s)}</li>`).join("")}</ol>`
          : "";

        const answerHtml = showFull
          ? `<div class="fc-answer-note"><strong>Nota per l'orale:</strong> ${formatRichText(current.answer)}</div>`
          : "";

        const labLink = current.proofLabUrl
          ? `<a class="fc-btn" href="${current.proofLabUrl}" target="_blank">Apri Proof Lab ↗</a>`
          : "";

        cardHtml = `
          <article class="fc-card">
            <div class="fc-card__meta">
              <span><strong>Mod. ${current.module}</strong> · ${escapeHtml(current.chapterTitle)}</span>
              <span class="fc-badge fc-badge--${current.type}">${TYPE_LABELS[current.type] || current.type}</span>
            </div>
            <h2 class="fc-card__title">${formatRichText(current.title)}</h2>
            <div class="fc-card__prompt">${formatRichText(current.prompt)}</div>

            ${showHint ? `<div class="fc-hint"><strong>Idea chiave:</strong> ${formatRichText(current.hint)}</div>` : ""}
            ${stepsHtml}
            ${answerHtml}

            <div class="fc-reveal-bar">
              ${!showHint && !showFull ? `<button class="fc-btn" id="fc-btn-hint">Mostra idea chiave</button>` : ""}
              ${!showFull && visibleSteps < totalSteps ? `<button class="fc-btn" id="fc-btn-step">Prossimo passo (${visibleSteps}/${totalSteps})</button>` : ""}
              ${!showFull ? `<button class="fc-btn fc-btn--primary" id="fc-btn-full">Mostra tutta la dimostrazione (Spazio)</button>` : ""}
              ${labLink}
            </div>

            ${showFull ? `
              <div class="fc-grade-bar">
                <button class="fc-grade fc-grade--again" data-q="1">1 · Non la so <small>${intervals[0]}</small></button>
                <button class="fc-grade fc-grade--hard"  data-q="2">2 · Difficile <small>${intervals[1]}</small></button>
                <button class="fc-grade fc-grade--good"  data-q="3">3 · Buona <small>${intervals[2]}</small></button>
                <button class="fc-grade fc-grade--easy"  data-q="4">4 · Facile <small>${intervals[3]}</small></button>
              </div>
            ` : ""}
          </article>
        `;
      }

      root.innerHTML = `
        <div class="fc-stats">
          <div class="fc-stat"><span class="fc-stat__val">${dueCount}</span><span class="fc-stat__lbl">Da ripassare ora</span></div>
          <div class="fc-stat"><span class="fc-stat__val">${seenCount}/${filtered.length}</span><span class="fc-stat__lbl">Carte viste</span></div>
          <div class="fc-stat"><span class="fc-stat__val">${masteredCount}</span><span class="fc-stat__lbl">Consolidate (≥6 gg)</span></div>
          <div class="fc-stat"><span class="fc-stat__val">${queue.length}</span><span class="fc-stat__lbl">In coda</span></div>
        </div>

        <div class="fc-controls">
          <label>Modulo
            <select id="fc-filter-module">
              <option value="all" ${filterModule === "all" ? "selected" : ""}>Tutti (1 &amp; 2)</option>
              <option value="2" ${filterModule === "2" ? "selected" : ""}>Solo Modulo 2 (Cap. 7–15)</option>
              <option value="1" ${filterModule === "1" ? "selected" : ""}>Solo Modulo 1 (Cap. 1–6)</option>
            </select>
          </label>
          <label>Capitolo
            <select id="fc-filter-chapter">
              <option value="all" ${filterChapter === "all" ? "selected" : ""}>Tutti i capitoli</option>
              ${chapterOptions}
            </select>
          </label>
          <label>Tipo
            <select id="fc-filter-type">
              <option value="all" ${filterType === "all" ? "selected" : ""}>Tutti</option>
              <option value="proof" ${filterType === "proof" ? "selected" : ""}>Dimostrazioni</option>
              <option value="theorem" ${filterType === "theorem" ? "selected" : ""}>Teoremi / Definizioni</option>
              <option value="counterexample" ${filterType === "counterexample" ? "selected" : ""}>Controesempi</option>
              <option value="complexity" ${filterType === "complexity" ? "selected" : ""}>Complessità / Riduzioni</option>
            </select>
          </label>
          <label>Modalità
            <select id="fc-study-mode">
              <option value="due" ${studyMode === "due" ? "selected" : ""}>Spaced Repetition (SM-2)</option>
              <option value="cram" ${studyMode === "cram" ? "selected" : ""}>Ripasso libero (tutte)</option>
            </select>
          </label>
          <button class="fc-btn" id="fc-export-json" title="Esporta progressi">Esporta JSON</button>
          <button class="fc-btn" id="fc-reset-progress" title="Azzera SM-2">Reset</button>
        </div>

        ${cardHtml}
      `;

      // Bind events
      document.getElementById("fc-filter-module").onchange = (e) => {
        filterModule = e.target.value;
        filterChapter = "all";
        cramIndex = 0;
        resetReveal();
        render();
      };
      document.getElementById("fc-filter-chapter").onchange = (e) => {
        filterChapter = e.target.value;
        cramIndex = 0;
        resetReveal();
        render();
      };
      document.getElementById("fc-filter-type").onchange = (e) => {
        filterType = e.target.value;
        cramIndex = 0;
        resetReveal();
        render();
      };
      document.getElementById("fc-study-mode").onchange = (e) => {
        studyMode = e.target.value;
        cramIndex = 0;
        resetReveal();
        render();
      };
      document.getElementById("fc-export-json").onclick = () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "vvt-flashcards-progress.json";
        a.click();
      };
      document.getElementById("fc-reset-progress").onclick = () => {
        if (confirm("Vuoi azzerare tutti i progressi SM-2 delle flashcard?")) {
          state = {};
          saveState(state);
          resetReveal();
          render();
        }
      };

      const switchCram = document.getElementById("fc-switch-cram");
      if (switchCram) {
        switchCram.onclick = () => {
          studyMode = "cram";
          cramIndex = 0;
          resetReveal();
          render();
        };
      }

      const btnHint = document.getElementById("fc-btn-hint");
      if (btnHint) btnHint.onclick = () => { showHint = true; render(); };

      const btnStep = document.getElementById("fc-btn-step");
      if (btnStep) btnStep.onclick = () => {
        revealedSteps += 1;
        if (revealedSteps >= current.steps.length) showFull = true;
        render();
      };

      const btnFull = document.getElementById("fc-btn-full");
      if (btnFull) btnFull.onclick = () => {
        showHint = true;
        showFull = true;
        render();
      };

      root.querySelectorAll(".fc-grade").forEach((btn) => {
        btn.onclick = () => {
          const q = Number(btn.getAttribute("data-q"));
          state[current.id] = scheduleSM2(state[current.id], q, Date.now());
          saveState(state);
          if (studyMode === "cram") cramIndex += 1;
          resetReveal();
          render();
        };
      });

      typesetMath(root);
    }

    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;
      if (e.code === "Space" && !showFull) {
        e.preventDefault();
        showHint = true;
        showFull = true;
        render();
      } else if (showFull && ["1", "2", "3", "4"].includes(e.key)) {
        const btn = root.querySelector(`.fc-grade[data-q="${e.key}"]`);
        if (btn) btn.click();
      }
    });

    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
