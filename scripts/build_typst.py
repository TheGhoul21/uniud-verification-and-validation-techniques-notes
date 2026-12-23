#!/usr/bin/env python3
"""
Convert LaTeX book chapters into mobile-optimized Typst HTML (and/or Mobile PDF).
- Extracts TikZ figures, mindmaps, and algorithm2e blocks, compiling them once to cached SVGs.
- Preprocesses custom book environments/macros from preamble.tex.
- Converts body LaTeX to Typst via Pandoc and wraps it with typst/template.typ.
- Compiles HTML chapters into book/ (with book/index.html and prev/next navigation).
"""

import argparse
import hashlib
import html as html_mod
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TYPST_DIR = ROOT / "typst"
SVG_DIR = TYPST_DIR / "svg"
BOOK_DIR = ROOT / "book"

CHAPTERS = [
    ("chapters/01-finite-state-automata.tex", "Ch. 1", "Finite-State Automata and Regular Languages", "Part I: Automata, Infinite Words, and Games"),
    ("chapters/02-regular-languages-and-decision-problems.tex", "Ch. 2", "Regular Languages and Decision Problems", "Part I: Automata, Infinite Words, and Games"),
    ("chapters/03-automata-over-infinite-words.tex", "Ch. 3", "Automata over Infinite Words", "Part I: Automata, Infinite Words, and Games"),
    ("chapters/04-complementation-of-omega-regular-languages.tex", "Ch. 4", "Complementation of ω-Regular Languages", "Part I: Automata, Infinite Words, and Games"),
    ("chapters/05-synthesis-and-games.tex", "Ch. 5", "Synthesis and Games", "Part I: Automata, Infinite Words, and Games"),
    ("chapters/06-planning-as-model-checking.tex", "Ch. 6", "Planning as Model Checking", "Part I: Automata, Infinite Words, and Games"),
    ("chapters/07-reactive-systems-smv-model-checking.tex", "Ch. 7", "Reactive Systems and SMV Model Checking", "Part II: Model Checking, Temporal Logic, and Verification Tools"),
    ("chapters/08-s1s-buchi-theorem.tex", "Ch. 8", "S1S and Büchi's Theorem", "Part II: Model Checking, Temporal Logic, and Verification Tools"),
    ("chapters/09-deterministic-automata-star-free-languages.tex", "Ch. 9", "Deterministic Automata and Star-Free Languages", "Part II: Model Checking, Temporal Logic, and Verification Tools"),
    ("chapters/10-tree-languages-tree-automata.tex", "Ch. 10", "Tree Languages and Tree Automata", "Part II: Model Checking, Temporal Logic, and Verification Tools"),
    ("chapters/11-linear-temporal-logic.tex", "Ch. 11", "Linear Temporal Logic", "Part II: Model Checking, Temporal Logic, and Verification Tools"),
    ("chapters/12-ltl-model-checking-and-fairness.tex", "Ch. 12", "LTL Model Checking and Fairness", "Part II: Model Checking, Temporal Logic, and Verification Tools"),
    ("chapters/13-ctl-and-symbolic-model-checking.tex", "Ch. 13", "CTL and Symbolic Model Checking", "Part II: Model Checking, Temporal Logic, and Verification Tools"),
    ("chapters/14-learning-regular-languages.tex", "Ch. 14", "Learning Regular Languages", "Part II: Model Checking, Temporal Logic, and Verification Tools"),
    ("chapters/15-security-protocol-verification-with-tamarin.tex", "Ch. 15", "Security Protocol Verification with Tamarin", "Part II: Model Checking, Temporal Logic, and Verification Tools"),
    ("chapters/appendix-a-logic-refresher.tex", "App. A", "Logic Refresher", "Appendices"),
    ("chapters/appendix-b-smv-reference.tex", "App. B", "SMV Reference", "Appendices"),
]

TIKZ_HEADER = r"""\documentclass[tikz,border=2pt]{standalone}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{newpxtext}
\usepackage[scale=0.92]{cabin}
\usepackage{amsmath, amssymb, amsfonts, mathtools}
\usepackage{newpxmath}
\usepackage{booktabs}
\usepackage{xcolor}
\usepackage{tikz}
\usetikzlibrary{arrows.meta, positioning, shapes.geometric, decorations.pathmorphing, decorations.pathreplacing,
                matrix, fit, backgrounds, automata, mindmap}

\definecolor{brightsky}{RGB}{48,188,237}
\definecolor{graphite}{RGB}{48,48,54}
\definecolor{ghostwhite}{RGB}{255,250,255}
\definecolor{tomato}{RGB}{252,81,48}
\definecolor{blackcolor}{RGB}{5,4,1}
\definecolor{vvteal}{RGB}{0,137,123}
\definecolor{vvorange}{RGB}{242,142,44}
\definecolor{vvviolet}{RGB}{126,87,194}
\definecolor{vvgray}{RGB}{128,134,139}
\colorlet{accent}{brightsky}
\colorlet{accentgold}{tomato}
\colorlet{accentdark}{graphite}
\colorlet{accentmid}{brightsky!55!white}
\colorlet{accentlight}{brightsky!18!white}
\colorlet{vvaccept}{vvteal}
\colorlet{vvtarget}{vvteal}
\colorlet{vvwin}{vvteal}
\colorlet{vvcounter}{vvorange}
\colorlet{vvenv}{vvorange}
\colorlet{vvreject}{vvgray}
\colorlet{vvsink}{vvgray}
\colorlet{vvlogic}{vvviolet}
\colorlet{vvsymbolic}{vvviolet}

\newcommand{\tto}[1]{\xrightarrow[{\;#1\;}]{}}
\newcommand{\posmerge}[1]{\mathrel{\overset{\sim}{=}_{#1}}}
\newcommand{\Oh}[1]{\mathcal{O}\!\left(#1\right)}
\newcommand{\Th}[1]{\Theta\!\left(#1\right)}
\newcommand{\Om}[1]{\Omega\!\left(#1\right)}
\newcommand{\R}{\mathbb{R}}
\newcommand{\Z}{\mathbb{Z}}
\newcommand{\N}{\mathbb{N}}
\newcommand{\circled}[1]{\raisebox{-0.5pt}{\textcircled{\raisebox{-0.3pt}{\scriptsize #1}}}}
\newcommand{\cref}[1]{\texttt{\detokenize{#1}}}
\newcommand{\Cref}[1]{Prop.}

\tikzset{
  feasible region/.style={fill=blue!10, draw=blue!50, opacity=0.6},
  pivot cell/.style={fill=yellow!40, draw=yellow!70!black, thick},
  cut line/.style={red, dashed, very thick},
  flow edge/.style={-Stealth, thick},
  flow label/.style={midway, font=\small, fill=white, inner sep=1pt},
  vv state/.style={draw=graphite, circle, thick, minimum size=8mm, font=\small},
  vv accepting/.style={vv state, fill=vvaccept!14, draw=vvaccept!80!black, line width=1.1pt},
  vv target/.style={vv state, fill=vvtarget!14, draw=vvtarget!80!black, line width=1.1pt},
  vv winning/.style={vv state, fill=vvwin!14, draw=vvwin!80!black, line width=1.1pt},
  vv counterexample/.style={draw=vvcounter!85!black, fill=vvcounter!14, thick},
  vv environment/.style={draw=vvenv!85!black, fill=vvenv!14, thick},
  vv rejected/.style={draw=vvreject!85!black, fill=vvreject!14, thick},
  vv sink/.style={vv state, fill=vvsink!14, draw=vvsink!80!black},
  vv logic/.style={draw=vvlogic!85!black, fill=vvlogic!12, thick},
  vv symbolic/.style={draw=vvsymbolic!85!black, fill=vvsymbolic!12, thick},
  vv edge/.style={-Stealth, thick, draw=graphite},
  vv dashed edge/.style={-Stealth, thick, dashed, draw=vvgray},
  vv pipeline/.style={draw=graphite!55, rounded corners, align=center,
    minimum width=2.55cm, minimum height=0.82cm, font=\scriptsize\sffamily,
    fill=gray!6},
  vv pipeline current/.style={vv pipeline, draw=vvteal!80!black,
    fill=vvteal!12, line width=1.1pt, font=\scriptsize\sffamily\bfseries},
  bs/.style={circle,draw,thick,minimum size=8mm,fill=blue!8},
  bf/.style={bs,double,fill=teal!12},
  ba/.style={-Stealth,thick},
  br/.style={ba,dashed,teal!65!black},
  union state/.style={circle,draw,thick,minimum size=7mm,inner sep=1pt},
  union final/.style={union state,double,fill=teal!10},
  union arrow/.style={-Stealth,thick},
  union copy/.style={union arrow,dashed,teal!65!black},
}

\newcommand{\vvPipelineNode}[5][]{%
  \ifnum#2=#3
    \node[vv pipeline current,#1] (#4) {#5};
  \else
    \node[vv pipeline,#1] (#4) {#5};
  \fi
}
"""

ALGO_HEADER = r"""\documentclass[border=4pt]{standalone}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{newpxtext}
\usepackage[scale=0.92]{cabin}
\usepackage{amsmath, amssymb, amsfonts, mathtools}
\usepackage{newpxmath}
\usepackage{varwidth}
\usepackage[ruled, vlined, linesnumbered]{algorithm2e}
\SetAlgoLined
\DontPrintSemicolon
\newcommand{\Oh}[1]{\mathcal{O}\!\left(#1\right)}
\newcommand{\R}{\mathbb{R}}
\newcommand{\Z}{\mathbb{Z}}
\newcommand{\N}{\mathbb{N}}
"""


def compile_latex_block_to_svg(code: str, header: str, wrap_varwidth: bool = False) -> str:
    """Compile a standalone LaTeX snippet (TikZ or algorithm2e) to cached SVG."""
    SVG_DIR.mkdir(parents=True, exist_ok=True)
    h = hashlib.md5((header + code).encode("utf-8")).hexdigest()[:12]
    svg_path = SVG_DIR / f"{h}.svg"
    if svg_path.exists():
        return h

    body = (
        f"\\begin{{varwidth}}{{14cm}}\n{code}\n\\end{{varwidth}}"
        if wrap_varwidth
        else code
    )
    tex_src = header + "\n\\begin{document}\n" + body + "\n\\end{document}\n"
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        (tmp / "fig.tex").write_text(tex_src, encoding="utf-8")
        res = subprocess.run(
            ["pdflatex", "-interaction=nonstopmode", "-halt-on-error", "fig.tex"],
            cwd=tmp,
            capture_output=True,
            text=True,
        )
        if res.returncode != 0:
            raise RuntimeError(
                f"pdflatex failed for snippet {h}:\n{res.stdout[-1500:]}\n{res.stderr}"
            )
        res_svg = subprocess.run(
            ["pdftocairo", "-svg", "fig.pdf", str(svg_path)],
            cwd=tmp,
            capture_output=True,
            text=True,
        )
        if res_svg.returncode != 0:
            raise RuntimeError(f"pdftocairo failed for {h}: {res_svg.stderr}")
    return h


def read_balanced_arg(s: str, pos: int, open_ch="{", close_ch="}") -> tuple[str, int]:
    while pos < len(s) and s[pos].isspace():
        pos += 1
    if pos >= len(s) or s[pos] != open_ch:
        return "", pos
    depth = 0
    start = pos + 1
    i = pos
    while i < len(s):
        ch = s[i]
        if ch == "\\" and i + 1 < len(s):
            i += 2
            continue
        if ch == open_ch:
            depth += 1
        elif ch == close_ch:
            depth -= 1
            if depth == 0:
                return s[start:i], i + 1
        i += 1
    raise ValueError(f"Unbalanced {open_ch}{close_ch} starting at {pos}")


def replace_command_1arg(s: str, cmd: str, repl_fn) -> str:
    out = []
    i = 0
    pattern = "\\" + cmd
    while i < len(s):
        idx = s.find(pattern, i)
        if idx == -1:
            out.append(s[i:])
            break
        after = idx + len(pattern)
        if after < len(s) and s[after].isalpha():
            out.append(s[i:after])
            i = after
            continue
        out.append(s[i:idx])
        opt = ""
        p = after
        while p < len(s) and s[p].isspace():
            p += 1
        if p < len(s) and s[p] == "[":
            opt, p = read_balanced_arg(s, p, "[", "]")
        arg, p = read_balanced_arg(s, p, "{", "}")
        out.append(repl_fn(arg, opt))
        i = p
    return "".join(out)


def replace_command_3arg(s: str, cmd: str, repl_fn) -> str:
    out = []
    i = 0
    pattern = "\\" + cmd
    while i < len(s):
        idx = s.find(pattern, i)
        if idx == -1:
            out.append(s[i:])
            break
        after = idx + len(pattern)
        if after < len(s) and s[after].isalpha():
            out.append(s[i:after])
            i = after
            continue
        out.append(s[i:idx])
        a1, p = read_balanced_arg(s, after)
        a2, p = read_balanced_arg(s, p)
        a3, p = read_balanced_arg(s, p)
        out.append(repl_fn(a1, a2, a3))
        i = p
    return "".join(out)


def unwrap_resizebox(s: str) -> str:
    out = []
    i = 0
    pat = "\\resizebox"
    while i < len(s):
        idx = s.find(pat, i)
        if idx == -1:
            out.append(s[i:])
            break
        out.append(s[i:idx])
        _, p = read_balanced_arg(s, idx + len(pat))
        _, p = read_balanced_arg(s, p)
        body, p = read_balanced_arg(s, p)
        out.append(body)
        i = p
    return "".join(out)


def expand_chapter_macros(tex: str) -> str:
    def repl_mindmap(num: str, _opt: str) -> str:
        mm_path = ROOT / "mindmaps" / "generated" / f"chapter-{int(num):02d}.tex"
        if not mm_path.exists():
            return ""
        mm_code = mm_path.read_text(encoding="utf-8")
        return (
            "\\begin{figure}[H]\n\\centering\n"
            + mm_code
            + "\n\\caption{Chapter "
            + num.strip()
            + " concept map.}\n\\end{figure}\n"
        )

    tex = replace_command_1arg(tex, "chaptermindmap", repl_mindmap)

    def repl_pipeline(num: str, _opt: str) -> str:
        n = num.strip()
        return (
            "\\begin{figure}[ht]\n\\centering\n"
            "\\begin{tikzpicture}[node distance=0.75cm]\n"
            f"  \\vvPipelineNode{{{n}}}{{1}}{{fsa}}{{finite\\\\automata}}\n"
            f"  \\vvPipelineNode[right=of fsa]{{{n}}}{{2}}{{buchi}}{{B\\\"uchi\\\\automata}}\n"
            f"  \\vvPipelineNode[right=of buchi]{{{n}}}{{3}}{{games}}{{games \\&\\\\synthesis}}\n"
            f"  \\vvPipelineNode[right=of games]{{{n}}}{{4}}{{logic}}{{temporal\\\\logic}}\n"
            f"  \\vvPipelineNode[right=of logic]{{{n}}}{{5}}{{mc}}{{model\\\\checking}}\n"
            f"  \\vvPipelineNode[right=of mc]{{{n}}}{{6}}{{sym}}{{symbolic\\\\methods}}\n"
            "  \\node[font=\\scriptsize\\sffamily\\color{vvteal!80!black}, above=0.18cm of fsa] {construction path};\n"
            "  \\draw[vv edge] (fsa) -- (buchi);\n"
            "  \\draw[vv edge] (buchi) -- (games);\n"
            "  \\draw[vv edge] (games) -- (logic);\n"
            "  \\draw[vv edge] (logic) -- (mc);\n"
            "  \\draw[vv edge] (mc) -- (sym);\n"
            "\\end{tikzpicture}\n"
            "\\caption{Where this chapter sits in the construction path of the book.}\n"
            "\\end{figure}\n"
        )

    tex = replace_command_1arg(tex, "constructionpipeline", repl_pipeline)
    return tex


def extract_nested_env(tex: str, env: str, handler) -> str:
    """Extract top-level \\begin{env}...\\end{env} blocks, supporting nested occurrences."""
    begin_pat = re.compile(rf"\\begin\{{{env}\}}")
    end_pat = re.compile(rf"\\end\{{{env}\}}")
    out = []
    i = 0
    while i < len(tex):
        m = begin_pat.search(tex, i)
        if not m:
            out.append(tex[i:])
            break
        out.append(tex[i : m.start()])
        depth = 1
        pos = m.end()
        while depth > 0 and pos < len(tex):
            mb = begin_pat.search(tex, pos)
            me = end_pat.search(tex, pos)
            if not me:
                raise ValueError(f"Unclosed \\begin{{{env}}}")
            if mb and mb.start() < me.start():
                depth += 1
                pos = mb.end()
            else:
                depth -= 1
                pos = me.end()
        block = tex[m.start() : pos]
        out.append(handler(block))
        i = pos
    return "".join(out)


def extract_visual_blocks(tex: str) -> str:
    """Replace TikZ and algorithm2e blocks with VVFIGTOKEN<hash>."""
    tex = unwrap_resizebox(tex)

    tex = extract_nested_env(
        tex,
        "tikzpicture",
        lambda block: f"\n\nVVFIGTOKEN{compile_latex_block_to_svg(block, TIKZ_HEADER)}\n\n",
    )

    algo_pat = re.compile(
        r"\\begin\{algorithm\}(?:\[[^\]]*\])?.*?\\end\{algorithm\}", re.DOTALL
    )
    def repl_algo(m: re.Match) -> str:
        # Strip [H] float placement so standalone compiles cleanly
        code = re.sub(r"\\begin\{algorithm\}\[[^\]]*\]", r"\\begin{algorithm}[H]", m.group(0))
        h = compile_latex_block_to_svg(code, ALGO_HEADER, wrap_varwidth=True)
        return f"\n\nVVFIGTOKEN{h}\n\n"

    tex = algo_pat.sub(repl_algo, tex)
    return tex


ENV_SPECS = {
    "chapteropening": ("none", "chapteropening"),
    "takeaway": ("none", "takeaway"),
    "proof": ("none", "proof"),
    "runningexample": ("req", "runningexample"),
    "catalyst": ("req", "catalyst"),
    "counterpoint": ("req", "counterpoint"),
    "proofmap": ("req", "proofmap"),
    "walkthrough": ("req", "walkthrough"),
    "intermezzo": ("req", "intermezzo"),
    "summarybox": ("opt", "summarybox"),
    "chapex": ("opt", "chapex"),
    "formaldetails": ("opt", "formaldetails"),
    "theorem": ("opt", "theorem"),
    "lemma": ("opt", "lemma"),
    "proposition": ("opt", "proposition"),
    "corollary": ("opt", "corollary"),
    "definition": ("opt", "definition"),
    "example": ("opt", "example"),
    "remark": ("opt", "remark"),
    "note": ("opt", "note"),
}


def parse_aux_labels() -> dict[str, str]:
    aux = ROOT / "main.aux"
    if not aux.exists():
        return {}
    labels: dict[str, str] = {}
    text = aux.read_text(encoding="utf-8", errors="ignore")
    for m in re.finditer(r"\\newlabel\{([^}]+)\}\{\{([^}]*)\}", text):
        key, num = m.group(1), m.group(2)
        if not key.endswith("@cref") and num:
            labels[key] = num
    return labels


def build_label_to_chapter_map() -> dict[str, str]:
    mapping: dict[str, str] = {}
    for rel, _, _, _ in CHAPTERS:
        p = ROOT / rel
        if p.exists():
            txt = p.read_text(encoding="utf-8", errors="ignore")
            html_name = f"{p.stem}.html"
            for m in re.finditer(r"\\label\{([^}]+)\}", txt):
                mapping[m.group(1)] = html_name
    return mapping


def label_prefix(key: str, cap: bool = False) -> str:
    prefixes = {
        "ch:": "chapter",
        "app:": "appendix",
        "sec:": "section",
        "subsec:": "section",
        "fig:": "figure",
        "tab:": "table",
        "thm:": "Theorem",
        "lem:": "Lemma",
        "prop:": "Proposition",
        "cor:": "Corollary",
        "def:": "Definition",
        "rem:": "Remark",
        "ex:": "Example",
        "eq:": "equation",
    }
    for p, name in prefixes.items():
        if key.startswith(p):
            return name.capitalize() if cap else name
    return "Ref." if cap else "ref."


def protect_custom_envs(tex: str) -> str:
    # Support \chapter*{Title} in appendices
    tex = re.sub(r"\\chapter\*\{([^}]+)\}", r"\\chapter{\1}", tex)

    tex = replace_command_1arg(
        tex,
        "aside",
        lambda body, _opt: f"\n\nVVASIDESTART\n{body}\nVVASIDEEND\n\n",
    )
    tex = replace_command_3arg(
        tex,
        "wtstep",
        lambda t, f, ex: (
            f"\n\nVVWTSTEPSTART\n{t}\nVVWTSTEPSEP1\n{f}\nVVWTSTEPSEP2\n{ex}\nVVWTSTEPEND\n\n"
        ),
    )

    def repl_prooflab(s: str) -> str:
        out = []
        i = 0
        pat = "\\prooflablink"
        while i < len(s):
            idx = s.find(pat, i)
            if idx == -1:
                out.append(s[i:])
                break
            out.append(s[i:idx])
            path, p = read_balanced_arg(s, idx + len(pat))
            desc, p = read_balanced_arg(s, p)
            out.append(f"VVPROOFLABSTART{path.strip()}VVPLSEP{desc.strip()}VVPROOFLABEND")
            i = p
        return "".join(out)

    tex = repl_prooflab(tex)

    for env, (arg_kind, typ_fn) in ENV_SPECS.items():
        begin_pat = re.compile(rf"\\begin\{{{env}\}}")
        end_str = f"\\end{{{env}}}"
        out = []
        i = 0
        while i < len(tex):
            m = begin_pat.search(tex, i)
            if not m:
                out.append(tex[i:])
                break
            out.append(tex[i : m.start()])
            p = m.end()
            title = ""
            if arg_kind == "req":
                title, p = read_balanced_arg(tex, p, "{", "}")
            elif arg_kind == "opt":
                while p < len(tex) and tex[p].isspace():
                    p += 1
                if p < len(tex) and tex[p] == "[":
                    title, p = read_balanced_arg(tex, p, "[", "]")
            end_idx = tex.find(end_str, p)
            if end_idx == -1:
                raise ValueError(f"Missing {end_str}")
            body = tex[p:end_idx]
            safe_title = title.replace("\n", " ").strip()
            out.append(
                f"\n\nVVENVSTART{typ_fn}TT{safe_title}TTENDHDR\n"
                f"{body}\n"
                f"VVENVEND{typ_fn}\n\n"
            )
            i = end_idx + len(end_str)
        tex = "".join(out)

    def repl_cref(m: re.Match, cap: bool) -> str:
        keys = [k.strip() for k in m.group(1).split(",") if k.strip()]
        return ", ".join(
            f"VVCREF{'C' if (cap and idx_k == 0) else 'L'}T{k}TEND"
            for idx_k, k in enumerate(keys)
        )

    tex = re.sub(r"\\Cref\{([^}]+)\}", lambda m: repl_cref(m, True), tex)
    tex = re.sub(r"\\cref\{([^}]+)\}", lambda m: repl_cref(m, False), tex)
    tex = re.sub(r"\\ref\{([^}]+)\}", lambda m: repl_cref(m, False), tex)
    tex = replace_command_1arg(tex, "Oh", lambda a, _o: f"\\mathcal{{O}}({a})")
    tex = replace_command_1arg(tex, "Om", lambda a, _o: f"\\Omega({a})")
    tex = replace_command_1arg(tex, "Th", lambda a, _o: f"\\Theta({a})")
    tex = replace_command_1arg(tex, "tto", lambda a, _o: f"\\xrightarrow{{{a}}}")
    tex = replace_command_1arg(tex, "posmerge", lambda a, _o: f"\\simeq_{{{a}}}")
    tex = replace_command_1arg(tex, "textsc", lambda a, _o: f"\\text{{{a}}}")
    tex = re.sub(r"\\(?:[Bb]igg?[lrm]?)(?![A-Za-z])", "", tex)
    tex = re.sub(r"\\qedhere\b", "", tex)
    tex = tex.replace("\\protect", "")
    tex = re.sub(r"\\begin\{itemize\}\[[^\]]*\]", r"\\begin{itemize}", tex)
    tex = re.sub(r"\\begin\{enumerate\}\[[^\]]*\]", r"\\begin{enumerate}", tex)
    tex = re.sub(r"\\renewcommand\{\\arraystretch\}\{[^}]+\}", "", tex)
    tex = re.sub(r"\\addcontentsline\{[^}]+\}\{[^}]+\}\{[^}]+\}", "", tex)
    tex = re.sub(r"\\needspace\{[^}]+\}", "", tex)
    tex = re.sub(r"\\Needspace\{[^}]+\}", "", tex)
    tex = tex.replace("\\medskip", "\n").replace("\\bigskip", "\n")
    tex = replace_command_1arg(tex, "tikzset", lambda _a, _o: "")
    tex = tex.replace("\\begingroup", "").replace("\\endgroup", "")
    return tex


def run_pandoc_to_typst(tex: str) -> str:
    res = subprocess.run(
        ["pandoc", "-f", "latex", "-t", "typst", "--wrap=none"],
        input=tex,
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        raise RuntimeError(f"Pandoc failed:\n{res.stderr}")
    return res.stdout


def escape_typst_str(s: str) -> str:
    return s.replace("\\", "\\\\").replace('"', '\\"')


def postprocess_typst(
    typ: str,
    current_html: str,
    aux_labels: dict[str, str],
    label_to_ch: dict[str, str],
) -> str:
    typ = re.sub(
        r"VVFIGTOKEN([0-9a-f]{12})",
        r'#image("svg/\1.svg", width: 100%)',
        typ,
    )

    typ = typ.replace("VVASIDESTART", "#aside[")
    typ = typ.replace("VVASIDEEND", "]")

    def repl_wtstep(m: re.Match) -> str:
        t = m.group(1).strip()
        f = m.group(2).strip()
        ex = m.group(3).strip()
        return f'#wtstep([{t}])[\n{f}\n][\n{ex}\n]'

    typ = re.sub(
        r"VVWTSTEPSTART\s*(.*?)\s*VVWTSTEPSEP1\s*(.*?)\s*VVWTSTEPSEP2\s*(.*?)\s*VVWTSTEPEND",
        repl_wtstep,
        typ,
        flags=re.DOTALL,
    )

    def repl_env_start(m: re.Match) -> str:
        fn = m.group(1)
        title = m.group(2).strip().replace("\\&", "&").replace("\\_", "_")
        arg_kind, _ = ENV_SPECS[fn]
        if arg_kind == "none":
            return f"#{fn}["
        elif arg_kind == "req":
            return f"#{fn}([{title}])["
        else:
            if title:
                return f"#{fn}(title: [{title}])["
            return f"#{fn}["

    typ = re.sub(r"VVENVSTART([a-z]+)TT(.*?)TTENDHDR", repl_env_start, typ, flags=re.DOTALL)
    typ = re.sub(r"VVENVEND([a-z]+)", "]", typ)

    # Typst 0.15 math symbol compatibility fixes
    typ = typ.replace("square.stroked.medium", "square.stroked")
    typ = typ.replace("\\Box", "square.stroked").replace("\\Diamond", "diamond.stroked")
    typ = typ.replace("angle.l", "chevron.l").replace("angle.r", "chevron.r")
    typ = typ.replace("tack.r.double", "tack.rr")
    typ = typ.replace("bracket.l.double", "⟦").replace("bracket.r.double", "⟧")
    typ = typ.replace("dot.circle", "dot.o")
    typ = re.sub(r"\bsect\b", "inter", typ)

    # Ensure standalone <label> (after [ or at start of line, including stacked <l1> <l2>) attaches to an inline box
    def _box_labels(m: re.Match) -> str:
        prefix = m.group(1)
        keys = re.findall(r"<([a-zA-Z0-9_:-]+)>", m.group(2))
        return prefix + " ".join(f"#box() <{k}>" for k in keys) + "\n\n"

    typ = re.sub(r"(\[\s*)((?:<[a-zA-Z0-9_:-]+>\s*)+)", _box_labels, typ)
    typ = re.sub(r"(?m)^()((?:<[a-zA-Z0-9_:-]+>\s*)+)", _box_labels, typ)
    # Only ensure heading newlines right after #box() <label>
    typ = re.sub(r"(#box\(\)\s*<[a-zA-Z0-9_:-]+>)[ \t]+(={1,6}\s+)", r"\1\n\n\2", typ)

    defined_labels = set(re.findall(r"<([a-zA-Z0-9_:-]+)>", typ))

    def repl_vvcref(m: re.Match) -> str:
        is_cap = m.group(1) == "C"
        key = m.group(2).replace("\\_", "_").replace("\\:", ":")
        num = aux_labels.get(key, "")
        pref = label_prefix(key, cap=is_cap)
        disp = f"{pref} {num}".strip() if num else pref
        if key in defined_labels:
            return f"#link(<{key}>)[{disp}]"
        target_html = label_to_ch.get(key)
        if target_html and target_html != current_html:
            return f'#link("{target_html}")[{disp}]'
        return disp

    typ = re.sub(r"VVCREF([CL])T(.*?)TEND", repl_vvcref, typ)

    def repl_prooflab_typ(m: re.Match) -> str:
        path = m.group(1).strip().replace("\\_", "_")
        desc = m.group(2).strip()
        return f'#link("https://vvt.aliteia.com/{path}")[Interactive Proof Lab: {desc}]'

    typ = re.sub(
        r"VVPROOFLABSTART(.*?)VVPLSEP(.*?)VVPROOFLABEND",
        repl_prooflab_typ,
        typ,
        flags=re.DOTALL,
    )

    def repl_ref(m: re.Match) -> str:
        lbl = m.group(1)
        if lbl in defined_labels:
            return f"@{lbl}"
        num = aux_labels.get(lbl, lbl)
        disp = f"{label_prefix(lbl, cap=True)} {num}"
        target_html = label_to_ch.get(lbl)
        if target_html and target_html != current_html:
            return f'#link("{target_html}")[{disp}]'
        return disp

    typ = re.sub(r"@([a-zA-Z0-9_:-]+)", repl_ref, typ)
    return typ


def build_chapter(
    chapter_tex: Path,
    out_path: Path,
    fmt: str = "html",
    nav: dict | None = None,
    aux_labels: dict[str, str] | None = None,
    label_to_ch: dict[str, str] | None = None,
    chapter_num: int | str | None = None,
) -> None:
    raw_tex = chapter_tex.read_text(encoding="utf-8")
    m_ch = re.search(r"\\chapter\*?\s*(?=\{)", raw_tex)
    if m_ch:
        raw_title, _ = read_balanced_arg(raw_tex, m_ch.end(), "{", "}")
        title = re.sub(r"\\(?:textsc|emph|textbf|textrm)\{([^}]*)\}", r"\1", raw_title).strip()
    else:
        title = chapter_tex.stem

    tex = expand_chapter_macros(raw_tex)
    tex = extract_visual_blocks(tex)
    tex = protect_custom_envs(tex)
    typ_body = run_pandoc_to_typst(tex)
    typ_body = postprocess_typst(
        typ_body,
        f"{chapter_tex.stem}.html",
        aux_labels or parse_aux_labels(),
        label_to_ch or build_label_to_chapter_map(),
    )

    nav_top = ""
    nav_bot = ""
    if nav:
        args = []
        if nav.get("prev_href"):
            args.append(f'prev-href: "{nav["prev_href"]}", prev-label: "{nav["prev_label"]}"')
        if nav.get("next_href"):
            args.append(f'next-href: "{nav["next_href"]}", next-label: "{nav["next_label"]}"')
        arg_str = ", ".join(args)
        nav_top = f"#booknav({arg_str})\n\n"
        nav_bot = f"\n\n#booknav({arg_str}{', ' if arg_str else ''}bottom: true)\n"

    typ_file = TYPST_DIR / f"{chapter_tex.stem}.typ"
    ch_arg = ""
    if isinstance(chapter_num, int):
        ch_arg = f", chapter-num: {chapter_num}"
    elif isinstance(chapter_num, str):
        ch_arg = f', chapter-num: "{chapter_num}"'
    header = (
        '#import "template.typ": *\n'
        f'#show: book-mobile.with(title: "{escape_typst_str(title)}"{ch_arg})\n\n'
        + nav_top
        + '#outline(title: "In this chapter", depth: 2)\n\n'
    )
    typ_file.write_text(header + typ_body + nav_bot, encoding="utf-8")

    out_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = ["typst", "compile"]
    if fmt == "html":
        cmd += ["--features", "html", "--format", "html"]
    cmd += [str(typ_file), str(out_path)]
    res = subprocess.run(cmd, cwd=TYPST_DIR, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Typst compile failed for {chapter_tex.name}:\n{res.stderr}")


def write_book_index() -> None:
    BOOK_DIR.mkdir(parents=True, exist_ok=True)
    groups: dict[str, list[tuple[str, str, str]]] = {}
    for rel, short, title, part in CHAPTERS:
        href = f"{Path(rel).stem}.html"
        groups.setdefault(part, []).append((href, short, title))

    sections_html = []
    for part, items in groups.items():
        lis = "\n".join(
            f'      <li><a href="{href}"><span class="ch-num">{html_mod.escape(short)}</span>'
            f'<span class="ch-title">{html_mod.escape(title)}</span></a></li>'
            for href, short, title in items
        )
        sections_html.append(
            f'    <section class="part">\n      <h2>{html_mod.escape(part)}</h2>\n'
            f'      <ul class="ch-list">\n{lis}\n      </ul>\n    </section>'
        )

    index_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Verification and Validation Techniques — Web Reader</title>
  <style>
    :root {{ --teal: #00897b; --graphite: #303036; --gray: #6b7280; }}
    body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
           color: var(--graphite); max-width: 720px; margin: 0 auto; padding: 18px 16px 48px; line-height: 1.55; }}
    .top-bar {{ display: flex; justify-content: space-between; align-items: center; gap: 12px;
                font-size: 0.9rem; margin-bottom: 14px; padding-bottom: 10px; border-bottom: 1px solid #e5e8ec; }}
    .top-bar a {{ color: var(--teal); text-decoration: none; font-weight: 600; }}
    h1 {{ font-size: 1.55rem; margin: 0 0 6px; }}
    .sub {{ color: var(--gray); font-size: 0.95rem; margin: 0 0 20px; }}
    h2 {{ font-size: 1.05rem; color: var(--teal); margin: 22px 0 8px; text-transform: uppercase; letter-spacing: 0.03em; }}
    .ch-list {{ list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }}
    .ch-list a {{ display: flex; align-items: baseline; gap: 10px; padding: 10px 12px;
                  border: 1px solid #e5e8ec; border-left: 3.5px solid var(--teal); border-radius: 6px;
                  text-decoration: none; color: var(--graphite); background: #fafcfb; }}
    .ch-list a:hover {{ background: #f0faf8; }}
    .ch-num {{ font-weight: 700; color: var(--teal); min-width: 52px; font-size: 0.88rem; }}
    .ch-title {{ font-weight: 500; }}
  </style>
</head>
<body>
  <div class="top-bar">
    <a href="../index.html">← Course Home</a>
    <span>
      <a href="../main-mobile.pdf">Mobile PDF</a> ·
      <a href="../main.pdf">Full PDF</a>
    </span>
  </div>
  <h1>Verification &amp; Validation Techniques</h1>
  <p class="sub">Mobile-friendly HTML chapters generated from the LaTeX lecture notes via Typst.</p>
{chr(10).join(sections_html)}
</body>
</html>
"""
    (BOOK_DIR / "index.html").write_text(index_html, encoding="utf-8")


def build_all(fmt: str = "html", only_chapters: list[str] | None = None) -> None:
    aux_labels = parse_aux_labels()
    label_to_ch = build_label_to_chapter_map()
    only_set = {Path(c).stem for c in only_chapters} if only_chapters else None
    built = 0
    for idx, (rel, short, _title, _part) in enumerate(CHAPTERS):
        p = ROOT / rel
        if only_set is not None and p.stem not in only_set:
            continue
        nav = {}
        if idx > 0:
            prev_rel, prev_short, _, _ = CHAPTERS[idx - 1]
            nav["prev_href"] = f"{Path(prev_rel).stem}.html"
            nav["prev_label"] = prev_short
        if idx + 1 < len(CHAPTERS):
            next_rel, next_short, _, _ = CHAPTERS[idx + 1]
            nav["next_href"] = f"{Path(next_rel).stem}.html"
            nav["next_label"] = next_short
        ch_num: int | str = (
            idx + 1 if idx < 15 else ("A" if idx == 15 else "B")
        )
        out = BOOK_DIR / f"{p.stem}.{fmt}"
        print(f"[{idx+1}/{len(CHAPTERS)}] Building {p.stem}.{fmt}...")
        build_chapter(
            p,
            out,
            fmt=fmt,
            nav=nav,
            aux_labels=aux_labels,
            label_to_ch=label_to_ch,
            chapter_num=ch_num,
        )
        built += 1
    if fmt == "html":
        write_book_index()
    print(f"Built {built} chapter(s) in {BOOK_DIR}!")


def build_book_pdf(out_pdf: Path) -> None:
    """Combine all chapters into a single mobile-formatted Typst PDF."""
    aux_labels = parse_aux_labels()
    label_to_ch = build_label_to_chapter_map()

    parts = [
        '#import "template.typ": *\n',
        '#show: book-mobile.with(title: "Verification and Validation Techniques — Mobile Edition")\n\n',
        '#outline(title: "Table of Contents", depth: 2)\n#pagebreak()\n\n',
    ]

    for idx, (rel, _short, _title, _part) in enumerate(CHAPTERS):
        p = ROOT / rel
        print(f"[{idx+1}/{len(CHAPTERS)}] Preparing {p.name} for mobile PDF...")
        raw_tex = p.read_text(encoding="utf-8")
        tex = expand_chapter_macros(raw_tex)
        tex = extract_visual_blocks(tex)
        tex = protect_custom_envs(tex)
        typ_body = run_pandoc_to_typst(tex)
        typ_body = postprocess_typst(
            typ_body,
            f"{p.stem}.html",
            aux_labels,
            label_to_ch,
        )
        # In combined book PDF, turn cross-chapter .html links into plain text (internal links already use <label>)
        typ_body = re.sub(r'#link\("[^"]+\.html"\)\[([^\]]+)\]', r"\1", typ_body)
        if idx > 0:
            parts.append("\n#pagebreak(weak: true)\n")
        parts.append(typ_body)

    typ_file = TYPST_DIR / "main-mobile.typ"
    typ_file.write_text("".join(parts), encoding="utf-8")
    print(f"Compiling {typ_file.name} -> {out_pdf.name}...")
    res = subprocess.run(
        ["typst", "compile", str(typ_file), str(out_pdf)],
        cwd=TYPST_DIR,
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        raise RuntimeError(f"Typst compile failed for {out_pdf.name}:\n{res.stderr}")
    print(f"Done! Output: {out_pdf}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("chapter", nargs="?", help="Path to single chapter .tex file")
    parser.add_argument("--all", action="store_true", help="Build all chapters into book/")
    parser.add_argument("--book-pdf", action="store_true", help="Build combined main-mobile.pdf")
    parser.add_argument("--chapters", nargs="+", help="Build only specific chapters into book/ (preserving nav)")
    parser.add_argument("--format", choices=["html", "pdf"], default="html")
    parser.add_argument("-o", "--output", help="Output path for single-chapter build")
    args = parser.parse_args()
    if args.book_pdf:
        out = ROOT / (args.output or "main-mobile.pdf")
        build_book_pdf(out)
    elif args.all or args.chapters:
        build_all(fmt=args.format, only_chapters=args.chapters)
    else:
        ch = ROOT / (args.chapter or "chapters/11-linear-temporal-logic.tex")
        out = ROOT / (args.output or f"typst/{ch.stem}.{args.format}")
        build_chapter(ch, out, fmt=args.format)


if __name__ == "__main__":
    main()
