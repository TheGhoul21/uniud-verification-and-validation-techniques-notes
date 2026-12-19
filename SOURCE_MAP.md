# Source Map

This file records the current Supabase source inventory for the lecture-notes
book. It is intentionally a source map, not the final pedagogical order.

Current total: 40 lectures with attachments.

- Course 88: 12 lectures.
- Course 89: 28 lectures.

## Supabase Tables

- `Courses`: course-level buckets.
- `Lectures`: individual lessons.
- `Lecture_Attachments`: relation from lectures to attachments.
- `Attachments`: uploaded transcription/content files.

Primary retrieval pattern:

```sql
SELECT c.id AS course_id, l.id AS lecture_id, l.title,
       a.id AS attachment_id, a.name, a.mime_type, length(a.content) AS chars
FROM "Courses" c
JOIN "Lectures" l ON l.course = c.id
JOIN "Lecture_Attachments" la ON la.lecture = l.id
JOIN "Attachments" a ON a.id = la.attachment
WHERE c.id IN (88, 89)
ORDER BY c.id, l.id, a.id;
```

## Current Inventory

### Course 88 - Part I Source

Status: complete for the current plan, 12 lectures with one text/markdown
attachment each. The Part I draft has now been re-audited lecture by lecture
against the full transcripts. The current chapters cover all 12 lectures and
have been deepened with the main technical points that were initially
under-extracted: language concatenation and epsilon distinctions, epsilon-NFA
closure elimination, restricted/general/star-free regular expressions,
Myhill-Nerode quotient minimality, asynchronous Buchi intersection,
non-ultimately-periodic examples, saturation by $\approx_{\mathcal A}$,
ultimately-periodic fingerprints, railway interlocking verification, finite
strategy memory for Muller games, and weak/strong/strong-cyclic planning.

| Lecture | DB lecture id | Attachment status | Notes |
| --- | ---: | --- | --- |
| L01 | 651 | present | finite-state systems, words/languages, concatenation, Kleene star, DFA examples |
| L02 | 652 | present | NFA semantics, epsilon-closure, determinization, restricted/general/star-free regex |
| L03 | 653 | present | Kleene equivalence, closure constructions, decision reductions |
| L04 | 654 | present | omega-words, Buchi acceptance, closure, asynchronous intersection |
| L05 | 655 | present | omega-regular expressions, non-ultimately-periodic examples, congruence motivation |
| L06 | 656 | present | Büchi emptiness decidability; Myhill-Nerode, right-invariant equivalences, quotient/minimal DFA |
| L07 | 657 | present | relation $\approx_{\mathcal A}$, accepting paths, saturation, Ramsey setup |
| L08 | 658 | present | Buchi complementation, inclusion, ultimately-periodic fingerprint |
| L09 | 659 | present | railway interlocking case study, model-based verification, synthesis motivation |
| L10 | 660 | present | game arenas, strategies, winning regions, automata-to-game construction |
| L11 | 661 | present | weak/full Muller games, appearance records, LAR memory, parity reduction |
| L12 | 662 | present | planning as model checking, preimages, weak/strong/strong-cyclic plans |

### Course 89 - Part II Source

Status: complete for the current plan, 28 lectures with one text/markdown
attachment each.

Chapter 7 is derived from L01--L03.  Its pedagogical order is editorially
reorganised: L01 supplies the problem and model-checking framework, L02 the
core SMV language and operational examples, and L03 hierarchical and
asynchronous modelling together with the introductory fairness material.

| Lecture | DB lecture id | Attachment status | Notes |
| --- | ---: | --- | --- |
| L01 | 663 | present | reactive systems; formal-methods comparison; model-checking inputs, workflow, verification/validation and state explosion; Kripke structures; arbiter; SMV introduction |
| L02 | 664 | present | SMV `ASSIGN`/`case` semantics, simulation, `TRANS`, modulo-4 counter, non-determinism, `IVAR`, `DEFINE`; modules preview |
| L03 | 665 | present | modules, flattening and pass-by-reference; mechanical counter and reset; specifications and diagnostics; ring oscillator; asynchronous processes; producer--consumer; justice, compassion and NuSMV fairness syntax |
| L04 | 666 | present | S1S introduction and connection to automata |
| L05 | 667 | present | Büchi theorem: S1S and omega-regular languages |
| L06 | 668 | present | S1S decidability and extensions |
| L07 | 669 | present | S2S/trees intro, deterministic Muller/McNaughton direction |
| L08 | 670 | present | DMA Characterization Lemma, McNaughton's theorem (counterexamples $U V^\omega \neq U \overrightarrow{V}$ and $U \overrightarrow{V} \neq \overrightarrow{U V}$), WS1S $=$ S1S setup |
| L09 | 671 | present | deterministic Rabin automata (DRA, 3-state reset example); first-order S1S ($\text{FO-S1S}[<]$, $+1$ vs $<$, finite vs $\omega$ pentagons); star-free languages, star-free $\to \text{FO-S1S}[<]$, start of McNaughton--Papert ($\equiv_n$) |
| L10 | 672 | present | McNaughton--Papert proof ($\equiv_n$, $\equiv_n^1$, finite index, concatenation congruence, separation, Krohn--Rhodes remark); introduction to trees ($k$-ary trees, frontier, outer frontier, subtrees, binary encoding) |
| L11 | 673 | present | finite trees and tree automata (top-down/bottom-up, closure under Boolean ops and projection) |
| L12 | 674 | present | infinite tree automata (Büchi/Rabin examples, $T_3$: finitely many $a$'s per path); end of tree theory |
| L13 | 675 | present | LTL syntax/semantics and linear time (local `.md` transcript not in `.transcriptions/course_89/`) |
| L14 | 676 | present | LTL next/until and derived temporal operators (local `.md` transcript not in `.transcriptions/course_89/`) |
| L15 | 677 | present | LTL satisfiability: tableau graph (atoms), promising formulas, fulfilling paths, on-the-fly reachability (Savitch) |
| L16 | 678 | present | LTL tableau recap, generalized Büchi automata and de-generalization, LTL-to-NBA translation, LTL with past setup |
| L17 | 679 | present | LTL with past succinctness / doubly-exponential NBA lower bound; LTL model checking setup and counterexamples |
| L18 | 680 | present | LTL model checking algorithm, behavior graph (`loop` example, idling $\tau_I$), fairness and SCCs |
| L19 | 681 | present | end of LTL model checking; CTL syntax/semantics/examples, LTL vs CTL comparison, CTL* overview |
| L20 | 682 | present | explicit-state CTL model checking (`EX`, `AX`, `EU`, `AU` labeling); symbolic model checking intro |
| L21 | 683 | present | symbolic model checking and state-space explosion; bounded model checking (BMC) via SAT; OBDD/fixpoint preview |
| L22 | 684 | present | OBDDs: introduction, binary decision trees, reduction/minimization rules, Shannon expansion preview |
| L23 | 685 | present | OBDDs: variable ordering, recursive construction, satisfiability, CTL predicate-transformer setup |
| L24 | 686 | present | BDD-based symbolic CTL model checking: fixpoint/monotonicity proof for `EG`, overall algorithm |
| L25 | 687 | present | learning automata / learning regular languages |
| L26 | 688 | present | Myhill-Nerode approximations, test sets, learning algorithm |
| L27 | 689 | present | Tamarin prover and security protocol modelling |
| L28 | 690 | present | Tamarin facts, terms, multiset rewriting, protocol examples |
