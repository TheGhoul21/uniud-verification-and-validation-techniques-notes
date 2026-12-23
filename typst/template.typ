// Mobile-first Typst template for Verification and Validation Techniques
// Optimized for smartphone reading (108mm x 192mm, single-column, zero zoom needed)

#let vvteal = rgb(0, 137, 123)
#let vvorange = rgb(242, 142, 44)
#let vvlogic = rgb(126, 87, 194)
#let graphite = rgb(48, 48, 54)
#let vvgray = rgb(128, 134, 139)
#let brightsky = rgb(48, 188, 237)

#let align(alignment, body) = context {
  if target() == "html" { body } else { std.align(alignment, body) }
}

#let book-mobile(title: "", chapter-num: none, body) = context {
  let is-html = target() == "html"

  set document(title: title)
  set page(
    width: 108mm,
    height: 192mm,
    margin: (x: 6.5mm, top: 9mm, bottom: 10mm),
    footer: context [
      #set text(size: 7.5pt, fill: vvgray, font: ("Cabin", "Helvetica Neue", "Arial"))
      #std.align(right)[#counter(page).display("1 / 1", both: true)]
    ],
  )

  set text(
    font: ("New Computer Modern", "Palatino", "Georgia"),
    size: 9.6pt,
    fill: graphite,
    lang: "en",
  )

  set par(
    leading: 0.58em,
    spacing: 0.72em,
    justify: false,
  )

  if is-html {
    html.elem("style", "
      :root { --teal: #00897b; --orange: #f28e2c; --logic: #7e57c2; --graphite: #303036; --gray: #80868b; --sky: #30bced; }
      html { scroll-behavior: smooth; }
      body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: var(--graphite); max-width: 720px; margin: 0 auto; padding: 14px 16px 48px; line-height: 1.62; font-size: 16.5px; }
      h1 { font-size: 1.65rem; border-bottom: 2.5px solid var(--teal); padding-bottom: 0.3rem; margin-top: 0.4rem; }
      h2 { font-size: 1.25rem; margin-top: 1.8rem; color: var(--graphite); }
      h3 { font-size: 1.08rem; margin-top: 1.4rem; color: #5e35b1; }
      h4, h5 { font-size: 1rem; font-weight: 700; margin: 1.15rem 0 0.35rem; color: var(--graphite); }
      a { color: #00796b; text-decoration: none; border-bottom: 1px dotted rgba(0,121,107,0.45); }
      a:hover { border-bottom-style: solid; }
      img { max-width: 100%; height: auto; display: block; margin: 0.5rem auto; }
      figure { margin: 1.1rem 0; text-align: center; }
      figcaption { font-size: 0.85rem; color: var(--gray); margin-top: 0.35rem; }
      table { width: 100%; border-collapse: collapse; margin: 1rem 0; font-size: 0.9rem; display: block; overflow-x: auto; }
      th, td { border-bottom: 1px solid #e0e3e7; padding: 6px 8px; text-align: left; }
      th { font-weight: 600; background: #f6f8fa; }
      .vvcard { border-left: 4px solid var(--logic); background: #f8f5fd; border-radius: 6px; padding: 10px 12px; margin: 12px 0; }
      .vvcard-title { font-weight: 700; font-size: 0.92rem; margin-bottom: 4px; color: #5e35b1; }
      .vvcard.teal { border-left-color: var(--teal); background: #f1faf8; }
      .vvcard.teal .vvcard-title { color: #00695c; }
      .vvcard.orange { border-left-color: var(--orange); background: #fef7f0; }
      .vvcard.orange .vvcard-title { color: #c7690c; }
      .vvcard.sky { border-left-color: var(--sky); background: #f2fafe; }
      .vvcard.sky .vvcard-title { color: #0277bd; }
      .vvcard.gray { border-left-color: var(--gray); background: #f7f8fa; }
      .vvcard.gray .vvcard-title { color: #54595e; }
      .vvproof { border-left: 2px solid #d0d4d9; padding-left: 10px; margin: 10px 0; }
      .vvwtex { border-left: 3px solid var(--teal); background: #f0faf8; padding: 8px 10px; margin-top: 6px; border-radius: 4px; font-size: 0.94em; }
      .vvwtex-lbl { font-weight: 700; font-size: 0.8rem; color: var(--teal); letter-spacing: 0.03em; margin-bottom: 2px; }
      nav.vvtoc, nav[role='doc-toc'] { background: #f7f9fa; border: 1px solid #e5e8ec; border-radius: 6px; padding: 10px 14px; margin: 14px 0; font-size: 0.92rem; }
      nav[role='doc-toc'] h1 { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--gray); border-bottom: none; margin: 0 0 6px; padding-bottom: 0; }
      nav[role='doc-toc'] ol { padding-left: 1.1rem; margin: 4px 0; }
      .vvnav { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 0; margin: 6px 0 14px; border-bottom: 1px solid #e5e8ec; font-size: 0.88rem; }
      .vvnav-bot { border-bottom: none; border-top: 1px solid #e5e8ec; margin: 24px 0 6px; padding-top: 12px; }
      math[display='block'] { overflow-x: auto; max-width: 100%; padding: 4px 0; }
    ")
  }

  // Headings (suppress numbering on level >= 4 so \subsubsection and \paragraph never emit x.y.0.0.1)
  let base-num-fmt = if chapter-num == "A" or chapter-num == "B" { "A.1" } else { "1.1" }
  set heading(numbering: (..nums) => {
    let vals = nums.pos()
    if vals.len() <= 3 {
      numbering(base-num-fmt, ..vals)
    }
  })
  if type(chapter-num) == int {
    counter(heading).update(chapter-num - 1)
  } else if chapter-num == "A" {
    counter(heading).update(0)
  } else if chapter-num == "B" {
    counter(heading).update(1)
  }
  show heading.where(level: 1): it => {
    if is-html {
      html.elem("h1", it.body)
    } else {
      v(4pt)
      block(
        width: 100%,
        below: 10pt,
        stroke: (bottom: 1.5pt + vvteal),
        inset: (bottom: 5pt),
      )[
        #text(
          font: ("Cabin", "Helvetica Neue", "Arial"),
          size: 16pt,
          weight: "bold",
          fill: graphite,
        )[#it.body]
      ]
    }
  }
  show heading.where(level: 2): it => {
    if is-html {
      html.elem("h2", [#counter(heading).display() #it.body])
    } else {
      v(8pt)
      block(below: 5pt)[
        #text(
          font: ("Cabin", "Helvetica Neue", "Arial"),
          size: 12pt,
          weight: "bold",
          fill: graphite,
        )[#counter(heading).display() #it.body]
      ]
    }
  }
  show heading.where(level: 3): it => {
    if is-html {
      html.elem("h3", [#counter(heading).display() #it.body])
    } else {
      v(6pt)
      block(below: 4pt)[
        #text(
          font: ("Cabin", "Helvetica Neue", "Arial"),
          size: 10.5pt,
          weight: "bold",
          fill: vvlogic.darken(15%),
        )[#counter(heading).display() #it.body]
      ]
    }
  }
  show heading.where(level: 4): it => {
    if is-html {
      html.elem("h4", it.body)
    } else {
      v(4pt)
      block(below: 3pt)[
        #text(
          font: ("Cabin", "Helvetica Neue", "Arial"),
          size: 9.6pt,
          weight: "bold",
          fill: graphite,
        )[#it.body]
      ]
    }
  }
  show heading.where(level: 5): it => {
    if is-html {
      html.elem("h5", it.body)
    } else {
      v(4pt)
      block(below: 3pt)[
        #text(
          font: ("Cabin", "Helvetica Neue", "Arial"),
          size: 9.6pt,
          weight: "bold",
          fill: graphite,
        )[#it.body]
      ]
    }
  }

  // Math & code
  show math.equation.where(block: true): it => {
    set std.align(center)
    block(width: 100%, above: 6pt, below: 6pt, breakable: false)[#it]
  }
  show raw.where(block: false): set text(size: 8.5pt, fill: graphite)

  // Lists
  set list(indent: 4pt, body-indent: 5pt, spacing: 4pt)
  set enum(indent: 4pt, body-indent: 5pt, spacing: 4pt)

  // Figures: always full width on mobile
  show figure: it => {
    set std.align(center)
    block(width: 100%, above: 7pt, below: 8pt, breakable: false)[
      #it.body
      #if it.caption != none [
        #v(3pt)
        #text(size: 8.2pt, fill: vvgray)[#it.caption]
      ]
    ]
  }

  // Tables: compact mobile styling
  set table(
    stroke: (x: none, y: 0.4pt + vvgray.lighten(40%)),
    inset: (x: 4pt, y: 4pt),
  )
  show table: set text(size: 8.2pt)

  show link: set text(fill: vvteal.darken(15%))

  body
}

// Reusable callout card helper (PDF block + HTML styled div)
#let vvcard(accent: vvlogic, bg: rgb(247, 245, 252), cls: "", title: none, body) = context {
  if target() == "html" {
    html.elem("div", attrs: (class: ("vvcard " + cls).trim()), [
      #if title != none [
        #html.elem("div", attrs: (class: "vvcard-title"), title)
      ]
      #body
    ])
  } else {
    block(
      width: 100%,
      fill: bg,
      stroke: (left: 2.5pt + accent, rest: 0.4pt + accent.lighten(60%)),
      radius: 3pt,
      inset: (x: 7pt, y: 6pt),
      above: 6pt,
      below: 7pt,
      breakable: true,
    )[
      #if title != none [
        #text(
          font: ("Cabin", "Helvetica Neue", "Arial"),
          size: 9pt,
          weight: "bold",
          fill: accent.darken(15%),
        )[#title]
        #parbreak()
      ]
      #body
    ]
  }
}

#let chapteropening(body) = vvcard(
  accent: brightsky,
  bg: rgb(242, 250, 254),
  cls: "sky",
  title: "Chapter Roadmap",
  body,
)

#let runningexample(title, body) = vvcard(
  accent: vvteal,
  bg: rgb(240, 250, 248),
  cls: "teal",
  title: [Running Example — #title],
  body,
)

#let theorem(title: none, body) = vvcard(
  accent: vvlogic,
  bg: rgb(248, 245, 253),
  cls: "",
  title: if title != none [Theorem (#title)] else [Theorem],
  body,
)

#let lemma(title: none, body) = vvcard(
  accent: vvlogic,
  bg: rgb(248, 245, 253),
  cls: "",
  title: if title != none [Lemma (#title)] else [Lemma],
  body,
)

#let proposition(title: none, body) = vvcard(
  accent: vvlogic,
  bg: rgb(248, 245, 253),
  cls: "",
  title: if title != none [Proposition (#title)] else [Proposition],
  body,
)

#let definition(title: none, body) = vvcard(
  accent: vvteal,
  bg: rgb(242, 250, 249),
  cls: "teal",
  title: if title != none [Definition (#title)] else [Definition],
  body,
)

#let example(title: none, body) = vvcard(
  accent: vvteal,
  bg: rgb(246, 250, 249),
  cls: "teal",
  title: if title != none [Example (#title)] else [Example],
  body,
)

#let remark(title: none, body) = vvcard(
  accent: vvgray,
  bg: rgb(247, 248, 249),
  cls: "gray",
  title: if title != none [Remark (#title)] else [Remark],
  body,
)

#let corollary(title: none, body) = vvcard(
  accent: vvlogic,
  bg: rgb(248, 245, 253),
  cls: "",
  title: if title != none [Corollary (#title)] else [Corollary],
  body,
)

#let note(title: none, body) = vvcard(
  accent: vvgray,
  bg: rgb(247, 248, 249),
  cls: "gray",
  title: if title != none [Note (#title)] else [Note],
  body,
)

#let formaldetails(title: none, body) = vvcard(
  accent: graphite,
  bg: rgb(245, 246, 248),
  cls: "gray",
  title: if title != none and title != [] [Formal Details — #title] else [Formal Details],
  body,
)

#let intermezzo(title, body) = vvcard(
  accent: brightsky,
  bg: rgb(242, 250, 254),
  cls: "sky",
  title: [Intermezzo — #title],
  body,
)

#let booknav(prev-href: none, prev-label: none, next-href: none, next-label: none, bottom: false) = context {
  if target() == "html" {
    let cls = if bottom { "vvnav vvnav-bot" } else { "vvnav" }
    html.elem("div", attrs: (class: cls), [
      #if prev-href != none {
        link(prev-href)[← #prev-label]
      } else {
        html.elem("span", [])
      }
      #link("index.html")[Contents]
      #if next-href != none {
        link(next-href)[#next-label →]
      } else {
        html.elem("span", [])
      }
    ])
  }
}

#let proof(body) = context {
  if target() == "html" {
    html.elem("div", attrs: (class: "vvproof"), [
      _Proof._ #body #h(1em) $square.stroked$
    ])
  } else {
    block(
      width: 100%,
      above: 4pt,
      below: 6pt,
      inset: (left: 5pt),
      stroke: (left: 1pt + vvgray.lighten(40%)),
    )[
      _Proof._ #body #h(1fr) $square.stroked$
    ]
  }
}

#let catalyst(title, body) = vvcard(
  accent: vvorange,
  bg: rgb(254, 248, 242),
  cls: "orange",
  title: [Catalyst — #title],
  body,
)

#let counterpoint(title, body) = vvcard(
  accent: vvorange,
  bg: rgb(254, 247, 240),
  cls: "orange",
  title: [Counterpoint: #title],
  body,
)

#let takeaway(body) = vvcard(
  accent: vvteal,
  bg: rgb(239, 249, 247),
  cls: "teal",
  title: [Key Takeaway],
  body,
)

#let summarybox(title: [Summary], body) = vvcard(
  accent: graphite,
  bg: rgb(245, 246, 248),
  cls: "gray",
  title: title,
  body,
)

#let aside(body) = vvcard(
  accent: vvgray,
  bg: rgb(248, 248, 250),
  cls: "gray",
  title: [Note],
  [ #set text(size: 8.8pt); #body ],
)

#let chapex(title: none, body) = vvcard(
  accent: brightsky,
  bg: rgb(245, 250, 253),
  cls: "sky",
  title: if title != none [Exercise — #title] else [Exercise],
  body,
)

#let proofmap(title, body) = vvcard(
  accent: vvlogic,
  bg: rgb(249, 247, 253),
  cls: "",
  title: [Proof Map — #title],
  body,
)

#let walkthrough(title, body) = vvcard(
  accent: vvlogic,
  bg: rgb(249, 247, 253),
  cls: "",
  title: [Proof Walkthrough — #title],
  body,
)

// Mobile-stacked walkthrough step: formal step first, then example below
#let wtstep(title, formal, ex) = context {
  if target() == "html" {
    html.elem("div", [
      #html.elem("strong", title)
      #formal
      #html.elem("div", attrs: (class: "vvwtex"), [
        #html.elem("div", attrs: (class: "vvwtex-lbl"), "▶ EXAMPLE")
        #ex
      ])
    ])
  } else {
    block(width: 100%, above: 5pt, below: 5pt)[
      #text(
        font: ("Cabin", "Helvetica Neue", "Arial"),
        size: 9pt,
        weight: "bold",
        fill: vvlogic.darken(10%),
      )[#title]
      #v(2pt)
      #formal
      #block(
        width: 100%,
        fill: rgb(240, 250, 248),
        stroke: (left: 1.8pt + vvteal),
        inset: (x: 6pt, y: 4pt),
        above: 4pt,
        below: 2pt,
        radius: 2pt,
      )[
        #text(
          font: ("Cabin", "Helvetica Neue", "Arial"),
          size: 7.8pt,
          weight: "bold",
          fill: vvteal,
        )[▶ EXAMPLE]
        #parbreak()
        #set text(size: 8.8pt)
        #ex
      ]
    ]
  }
}
