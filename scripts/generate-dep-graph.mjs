#!/usr/bin/env node

/**
 * Extract theorem, lemma, proposition, corollary, and definition nodes plus
 * cross-chapter dependency edges from chapters/NN-*.tex into
 * mindmaps/dep-graph-data.json.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "..");
const chaptersDir = path.join(repoRoot, "chapters");
const outPath = path.join(repoRoot, "mindmaps", "dep-graph-data.json");

const SHARED_COUNTERS = new Set([
  "theorem",
  "lemma",
  "corollary",
  "proposition",
  "definition",
  "example",
  "problem",
  "remark",
  "note",
  "observation",
  "exercise",
]);

const GRAPH_KINDS = new Set([
  "theorem",
  "lemma",
  "corollary",
  "proposition",
  "definition",
]);

function stripComments(source) {
  return source
    .split("\n")
    .map((line) => {
      for (let i = 0; i < line.length; i += 1) {
        if (line[i] !== "%") continue;
        let bs = 0;
        for (let c = i - 1; c >= 0 && line[c] === "\\"; c -= 1) bs += 1;
        if (bs % 2 === 0) return line.slice(0, i);
      }
      return line;
    })
    .join("\n");
}

function readBalanced(source, start, open = "{", close = "}") {
  if (source[start] !== open) return null;
  let depth = 0;
  for (let i = start; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === open && source[i - 1] !== "\\") depth += 1;
    if (ch === close && source[i - 1] !== "\\") {
      depth -= 1;
      if (depth === 0) {
        return { value: source.slice(start + 1, i), end: i + 1 };
      }
    }
  }
  return null;
}

function cleanLatexText(raw) {
  let s = raw;
  // Resolve \texorpdfstring{a}{b} -> b (or a if simple)
  while (s.includes("\\texorpdfstring")) {
    const idx = s.indexOf("\\texorpdfstring");
    const first = readBalanced(s, idx + "\\texorpdfstring".length);
    if (!first) break;
    const second = readBalanced(s, first.end);
    if (!second) break;
    s = s.slice(0, idx) + first.value + s.slice(second.end);
  }
  s = s
    .replace(/\\"u/g, "ü")
    .replace(/\\"o/g, "ö")
    .replace(/\\"a/g, "ä")
    .replace(/\\`e/g, "è")
    .replace(/\\'e/g, "é")
    .replace(/--/g, "–")
    .replace(/\\textbf\{([^}]*)\}/g, "$1")
    .replace(/\\emph\{([^}]*)\}/g, "$1")
    .replace(/\\textit\{([^}]*)\}/g, "$1")
    .replace(/\\texttt\{([^}]*)\}/g, "$1")
    .replace(/\\tto\{([^}]*)\}/g, "\\xrightarrow{$1}")
    .replace(/\\posmerge\{([^}]*)\}/g, "\\widetilde{=}_{$1}")
    .replace(/\\Oh\b/g, "\\mathcal{O}")
    .replace(/\\cref\{([^}]+)\}/g, "[$1]")
    .replace(/\\Cref\{([^}]+)\}/g, "[$1]")
    .replace(/\\ref\{([^}]+)\}/g, "[$1]")
    .replace(/\\label\{[^}]+\}/g, "")
    .replace(/\\begin\{(?:enumerate|itemize)\}(?:\[[^\]]*\])?/g, "")
    .replace(/\\end\{(?:enumerate|itemize)\}/g, "")
    .replace(/\\item\b/g, "• ")
    .replace(/\\\[/g, " $$")
    .replace(/\\\]/g, "$$ ")
    .replace(/\s+/g, " ")
    .trim();
  return s;
}

function extractChapterTitle(clean, chNum) {
  const m = clean.match(/\\chapter(?:\[[^\]]*\])?\{/);
  if (!m) return `Chapter ${chNum}`;
  const brace = readBalanced(clean, m.index + m[0].length - 1);
  return brace ? cleanLatexText(brace.value).replace(/\$\\omega\$-/g, "ω-") : `Chapter ${chNum}`;
}

function extractRefs(text) {
  const refs = [];
  const re = /\\(?:cref|Cref|ref)\{([^}]+)\}/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    for (const part of m[1].split(",")) {
      const trimmed = part.trim();
      if (trimmed) refs.push(trimmed);
    }
  }
  return refs;
}

const chapterFiles = fs
  .readdirSync(chaptersDir)
  .filter((f) => /^\d{2}-.*\.tex$/.test(f))
  .sort();

const chapters = [];
const nodes = [];
const labelSet = new Set();
const rawDeps = []; // { from: labelOfDependent, to: labelOfPrerequisite }

for (const file of chapterFiles) {
  const chNum = parseInt(file.slice(0, 2), 10);
  const fullPath = path.join(chaptersDir, file);
  const raw = fs.readFileSync(fullPath, "utf8");
  const clean = stripComments(raw);
  const chTitle = extractChapterTitle(clean, chNum);
  chapters.push({ number: chNum, title: chTitle, slug: file.replace(/\.tex$/, "") });

  // Tokenize sections and theorem-like environments in document order
  const tokenRe =
    /\\section(\*)?\b|\\begin\{(theorem|lemma|corollary|proposition|definition|example|problem|remark|note|observation|exercise|proof|walkthrough|formaldetails|takeaway|catalyst)\}/g;

  let sectionNum = 0;
  let itemNum = 0;
  let currentSection = "";
  let lastGraphNode = null;
  let lastUnprovedResult = null;
  let pendingCatalystRefs = [];

  let tm;
  while ((tm = tokenRe.exec(clean)) !== null) {
    if (tm[0].startsWith("\\section")) {
      if (!tm[1]) {
        let cur = tokenRe.lastIndex;
        while (/\s/.test(clean[cur] || "")) cur += 1;
        const brace = readBalanced(clean, cur);
        sectionNum += 1;
        itemNum = 0;
        currentSection = brace ? cleanLatexText(brace.value) : `Section ${chNum}.${sectionNum}`;
      }
      lastGraphNode = null;
      lastUnprovedResult = null;
      pendingCatalystRefs = [];
      continue;
    }

    const env = tm[2];
    let cursor = tokenRe.lastIndex;
    while (/\s/.test(clean[cursor] || "")) cursor += 1;

    let optTitle = "";
    if (clean[cursor] === "[" || clean[cursor] === "{") {
      if (env === "walkthrough" || env === "catalyst" || env === "formaldetails") {
        const openCh = clean[cursor];
        const closeCh = openCh === "[" ? "]" : "}";
        const b = readBalanced(clean, cursor, openCh, closeCh);
        if (b) {
          optTitle = b.value;
          cursor = b.end;
        }
      } else if (clean[cursor] === "[") {
        const b = readBalanced(clean, cursor, "[", "]");
        if (b) {
          optTitle = b.value;
          cursor = b.end;
        }
      }
    }

    const endTag = `\\end{${env}}`;
    const endIdx = clean.indexOf(endTag, cursor);
    if (endIdx === -1) continue;
    const body = clean.slice(cursor, endIdx);

    if (SHARED_COUNTERS.has(env)) {
      itemNum += 1;
      const numStr = `${chNum}.${sectionNum}.${itemNum}`;
      if (GRAPH_KINDS.has(env)) {
        const lblMatch = body.match(/\\label\{([^}]+)\}/);
        const label = lblMatch ? lblMatch[1].trim() : `ch${chNum}-${env}-${numStr}`;

        const afterText = clean.slice(endIdx + endTag.length, endIdx + endTag.length + 500);
        let proofLab = null;
        const plMatch = afterText.match(/^\s*\\prooflablink\{([^}]+)\}\{([^}]*)\}/);
        if (plMatch) {
          proofLab = { url: plMatch[1].trim(), summary: cleanLatexText(plMatch[2]) };
        }

        const title = optTitle ? cleanLatexText(optTitle) : `${env[0].toUpperCase()}${env.slice(1)} ${numStr}`;
        let stmt = cleanLatexText(body);
        if (stmt.length > 380) stmt = stmt.slice(0, 377) + "...";

        const node = {
          id: label,
          kind: env,
          chapter: chNum,
          section: `${chNum}.${sectionNum}`,
          sectionTitle: currentSection,
          number: numStr,
          title,
          statement: stmt,
          proofLab,
          hasProof: false,
        };
        nodes.push(node);
        labelSet.add(label);
        lastGraphNode = node;
        if (env !== "definition") {
          lastUnprovedResult = node;
        }

        for (const r of extractRefs(body)) {
          rawDeps.push({ from: label, to: r });
        }
        for (const r of pendingCatalystRefs) {
          rawDeps.push({ from: label, to: r });
        }
        pendingCatalystRefs = [];
      }
    } else if (env === "proof" && lastGraphNode) {
      lastGraphNode.hasProof = true;
      if (lastUnprovedResult && lastUnprovedResult.id === lastGraphNode.id) {
        lastUnprovedResult = null;
      }
      for (const r of extractRefs(body)) {
        rawDeps.push({ from: lastGraphNode.id, to: r });
      }
    } else if (env === "walkthrough") {
      const targetNode =
        lastUnprovedResult && !lastUnprovedResult.hasProof
          ? lastUnprovedResult
          : lastGraphNode;
      if (targetNode) {
        targetNode.hasProof = true;
        for (const r of extractRefs(body)) {
          rawDeps.push({ from: targetNode.id, to: r });
        }
      }
      lastUnprovedResult = null;
    } else if ((env === "formaldetails" || env === "takeaway") && lastGraphNode) {
      for (const r of extractRefs(body)) {
        rawDeps.push({ from: lastGraphNode.id, to: r });
      }
    } else if (env === "catalyst") {
      pendingCatalystRefs = extractRefs(body);
    }
  }
}

// Curated cross-chapter backbone links stated in prose (not always via \cref inside proof)
const BACKBONE_EDGES = [
  // Ch1 -> Ch2 -> Ch3 -> Ch4
  ["def:dfa", "def:regular-language"],
  ["thm:subset-construction", "def:regular-language"],
  ["def:regular-language", "thm:kleene"],
  ["thm:epsilon-removal", "thm:kleene"],
  ["def:ijk", "thm:kleene"],
  ["def:rijk", "thm:kleene"],
  ["def:regular-language", "thm:regular-closure"],
  ["def:product-automaton", "thm:regular-closure"],
  ["thm:kleene", "thm:regular-closure"],
  ["def:regular-language", "thm:myhill-nerode"],
  ["lem:myhill-nerode-right-invariant", "thm:myhill-nerode"],
  ["prop:automaton-relation-properties", "thm:myhill-nerode"],
  ["def:myhill-nerode-relation", "lem:myhill-nerode-right-invariant"],
  ["def:automaton-right-equivalence", "prop:automaton-relation-properties"],
  ["def:buchi", "def:omega-regular-language"],
  ["def:buchi-run", "def:omega-regular-language"],
  ["def:omega-regular-language", "thm:omega-basic-closure"],
  ["def:omega-power", "thm:omega-basic-closure"],
  ["thm:omega-basic-closure", "thm:buchi-expression-equivalence"],
  ["def:omega-regular-expression", "thm:buchi-expression-equivalence"],
  ["def:buchi-run", "thm:buchi-emptiness"],
  ["def:ultimately-periodic", "cor:ultimately-periodic-witness"],
  ["thm:buchi-emptiness", "cor:ultimately-periodic-witness"],
  // Ch4 internal & cross-chapter
  ["def:regular-language", "lem:complement-from-saturation"],
  ["def:congruence", "lem:complement-from-saturation"],
  ["def:saturation", "lem:complement-from-saturation"],
  ["def:accepting-path-notation", "prop:regular-path-languages"],
  ["def:regular-language", "prop:regular-path-languages"],
  ["def:accepting-path-notation", "def:approx-a"],
  ["def:automaton-right-equivalence", "def:approx-a"],
  ["def:approx-a", "lem:approx-a-properties"],
  ["def:congruence", "lem:approx-a-properties"],
  ["def:saturation", "lem:approx-a-properties"],
  ["def:congruence", "lem:ramsey-decomposition"],
  ["def:position-merge", "prop:merge-persistence"],
  ["def:congruence", "prop:merge-persistence"],
  ["def:position-merge", "def:eventual-merge"],
  ["def:eventual-merge", "lem:eventual-merge-finite-index"],
  ["thm:buchi-emptiness", "thm:buchi-complementation"],
  ["thm:omega-basic-closure", "thm:buchi-complementation"],
  ["prop:regular-path-languages", "thm:buchi-complementation"],
  ["thm:buchi-complementation", "prop:ultimately-periodic-fingerprint"],
  ["thm:omega-basic-closure", "prop:ultimately-periodic-fingerprint"],
  ["cor:ultimately-periodic-witness", "prop:ultimately-periodic-fingerprint"],
  ["thm:buchi-complementation", "cor:buchi-inclusion"],
  ["thm:omega-basic-closure", "cor:buchi-inclusion"],
  ["thm:buchi-emptiness", "cor:buchi-inclusion"],
];

for (const [src, dst] of BACKBONE_EDGES) {
  rawDeps.push({ from: dst, to: src });
}

const KEY_PROPERTIES = {
  "def:regular-language": [
    "Recognized by a DFA (and equivalently an NFA, via Subset Construction Thm 1.4.1)",
    "Equivalently described by a regular expression (Kleene's Theorem 2.1.5)",
    "Equivalently has finite-index Myhill–Nerode relation ~_L (Thm 2.4.6)",
    "Closed under union, intersection, complement, concatenation, Kleene star (Thm 2.2.1)",
    "Emptiness, universality, inclusion, and equivalence are all decidable",
  ],
  "thm:kleene": [
    "DFA ⇔ NFA ⇔ ε-NFA ⇔ Regular Expression (restricted or general)",
    "Automaton → Regex via state elimination / R^k_{i,j} dynamic programming",
    "Regex → Automaton via Thompson construction + ε-removal",
  ],
  "thm:regular-closure": [
    "Closed under complement (swap F and Q\\F on complete DFA)",
    "Closed under union & intersection (product automaton)",
    "Closed under concatenation & Kleene star (ε-NFA)",
  ],
  "thm:myhill-nerode": [
    "L is regular ⇔ ~_L has finite index",
    "Minimal DFA states correspond 1-to-1 with ~_L-classes",
    "Every right-invariant equivalence compatible with L refines ~_L",
  ],
  "def:omega-regular-language": [
    "Recognized by a nondeterministic Büchi automaton (NBA)",
    "DBA are strictly weaker than NBA (cannot recognize 'finitely many saves')",
    "Closed under union, intersection, concatenation, ω-power, and complement (Thm 4.5.2)",
  ],
  "thm:omega-basic-closure": [
    "If U, V are regular (finite words), then U·V^ω is ω-regular",
    "Closed under union, asynchronous product intersection, concatenation (U·L), and ω-power (V^ω)",
  ],
  "thm:buchi-emptiness": [
    "L(A) ≠ ∅ ⇔ there is a reachable accepting state f ∈ F on a non-empty cycle (lasso)",
    "Decidable in linear time O(|Q| + |Δ|) via reachability + SCCs",
  ],
  "lem:complement-from-saturation": [
    "Each ≡-class U is regular (class-automaton DFA), so UV^ω is ω-regular (Thm 3.4.1)",
    "Saturation forces each UV^ω tile wholly inside L or wholly outside L",
    "Ramsey decomposition (Lem 4.4.1) ensures no word of L falls between tiles",
  ],
  "lem:approx-a-properties": [
    "Equivalence u ≈_A v ⇔ transition matrices M(u) = M(v) over {0, 1, 2}^{Q×Q}",
    "Congruence via matrix product M(uv) = M(u) ★ M(v); index ≤ 3^{n²}",
    "Saturates L(A) and hence also its complement (Prop 4.2.4)",
  ],
  "lem:ramsey-decomposition": [
    "Works for any finite-index congruence ≡ and every ω-word α ∈ Σ^ω",
    "Uses ~_α (finite index ≤ r) + Persistence + double pigeonhole + thinning",
    "Yields α ∈ U·V^ω with V·V ⊆ V (idempotent profile M_V ★ M_V = M_V)",
  ],
  "thm:buchi-complementation": [
    "Complements any NBA A via finite union of rejecting UV^ω tiles",
    "Naive blow-up 2^{O(n²)} (optimal Safra-style: 2^{O(n log n)})",
    "Unlocks decidability of inclusion, universality, and equivalence (Cor 4.6.1)",
  ],
};

// Build node index map to prevent backward cycles from prose/formaldetails
const nodeIndex = new Map();
nodes.forEach((n, idx) => {
  delete n.hasProof;
  if (KEY_PROPERTIES[n.id]) n.keyProperties = KEY_PROPERTIES[n.id];
  nodeIndex.set(n.id, idx);
});

// Deduplicate edges where both endpoints are graph nodes and source precedes target in book order
const edgeSet = new Set();
const edges = [];
for (const { from, to } of rawDeps) {
  if (!labelSet.has(from) || !labelSet.has(to) || from === to) continue;
  if (nodeIndex.get(to) >= nodeIndex.get(from)) continue; // keep strictly forward DAG
  const key = `${to}-->${from}`;
  if (edgeSet.has(key)) continue;
  edgeSet.add(key);
  edges.push({ source: to, target: from });
}

const data = {
  generatedAt: new Date().toISOString(),
  chapters,
  nodes,
  edges,
};

fs.writeFileSync(outPath, JSON.stringify(data, null, 2));
console.log(
  `Generated dependency graph: ${chapters.length} chapters, ${nodes.length} nodes, ${edges.length} edges -> ${path.relative(repoRoot, outPath)}`,
);
