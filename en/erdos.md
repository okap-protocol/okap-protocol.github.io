# 002 · Erdős #339: A proof and its rediscovery

A 2003 paper answered the question. In 2025, researchers used GPT‑5 Pro to match the paper to a catalogue entry that lacked a known solution. A Lean formalization appeared in a public repository in 2026.

These illustrative records were compiled by OKAP from public sources. The people named did not submit them.

## 1980 · Problem record

Paul Erdős & Ronald L. Graham · Documents [4] [1] [2]

Let A be an additive basis of order r, so every sufficiently large integer is a sum of at most r members of A. Do sums of exactly r distinct members of A form a set of positive lower density? Lower density is the limit inferior of the fraction of integers from 1 to N that belong to the set.

**Scope**　The year refers to the collection. Its authors are listed as documenting the problem. The date of first proposal and individual roles remain open. The number follows Thomas Bloom’s catalogue.

## 2003 · Published proof

Norbert Hegyvári · François Hennecart · Alain Plagne · Proves [2] [1]

The authors proved positive lower density for the restricted sumset. Their paper also treats a conjecture about upper density. This entry covers only the lower-density result for additive bases.

**Scope**　The year and statement follow the journal volume and abstract. The byline supports joint attribution. The material cited here does not divide the proof into individual steps.

- Published proof → answers → Problem record [2] [1]

## 2025 · Literature search

Mehtaab Sawhney · Locates [3] [5] [2]

Sawhney supplied a screenshot of the problem to GPT‑5 Pro. The search connected the catalogue entry to an existing proof. Sawhney and Mark Sellke documented the search in their joint report.

**Scope**　The report attributes the session in [Saw25a]. The searcher, tool and authors of the report have different roles. The proof remains attributed to the 2003 authors.

- Literature search → concerns → Problem record [3]

- Literature search → identified → Published proof [3] [2]

## 2026 · Lean contribution

Boris Alexeev · Deposits [6] [7] [8]

Boris Alexeev committed Erdos339.lean. The file cites the 2003 proof and lists Codex and GPT-5.6 Sol as formal authors. The theorem erdos_339 states that the restricted sumset has positive lower density.

**Scope**　This entry attributes the commit. The file header and theorem statement were inspected. No local compilation was performed. An independent verifier and verification log remain undocumented here.

- Lean contribution → cites the proof in → Published proof [7] [8]

## Comparison · The square case of #1026

The sources reviewed for #339 do not establish an independent second proof. Problem #1026 illustrates a different sequence of events. Two approaches led to the same result before an earlier paper was located. Only sequences of length k² are considered below.

### Scope of the proposition

For a sequence of k² distinct positive numbers, a monotone subsequence captures at least 1/k of the total sum. Stijn Cambie conjectured that 1/k is sharp. Tao later noted that an AI-assisted search found the same conjecture in Section 12 of a 1980 paper by Steele. [9]

### Two proof methods

Tao reports that in December 2025 Boris Alexeev ran Aristotle and obtained a Lean proof using rectangle packing. Koishi Chan then gave a different argument using a blow-up construction and the Erdős–Szekeres theorem. [9] [10]

### Earlier record

Tao reports that a conventional search then located the argument in a 2016 paper by Tidor, Wang and Yang. A different proof method, independent discovery and first publication require separate evidence. [10] [11]

## Sources and locators

1. [Thomas F. Bloom · Erdős Problems](https://www.erdosproblems.com/339) · Problem 339 · statement and references

2. [Hegyvári, Hennecart & Plagne · A proof of two Erdős conjectures on restricted addition and further results](https://doi.org/10.1515/crll.2003.055) · 2003 · vol. 560, pp. 199–220 · second conjecture in the abstract

3. [Mehtaab Sawhney & Mark Sellke · Early science acceleration experiments with GPT-5](https://cdn.openai.com/pdf/4a25f921-e4e0-479a-9b38-5367b47e8fd0/early-science-acceleration-experiments-with-gpt-5.pdf#page=26) · §II.2, pp. 25–26 · list of prior solutions and search for #339

4. [P. Erdős & R. L. Graham · Old and New Problems and Results in Combinatorial Number Theory](https://cdn.openai.com/pdf/4a25f921-e4e0-479a-9b38-5367b47e8fd0/early-science-acceleration-experiments-with-gpt-5.pdf#page=87) · 1980 collection · cited via the search report, p. 87 [EG80]

5. [Mehtaab Sawhney · Interaction with GPT-5 Pro](https://cdn.openai.com/pdf/4a25f921-e4e0-479a-9b38-5367b47e8fd0/early-science-acceleration-experiments-with-gpt-5.pdf#page=89) · Report p. 89 [Saw25a] · attribution of the search session

6. [Boris Alexeev · Add Erdos339](https://github.com/plby/lean-proofs/commit/9482cc90c4b51c9fa76d43f4920cec3ea6ceb51b) · 17 Aug 2026 · initial commit 9482cc9

7. [Erdos339.lean · 33a6b9a](https://github.com/plby/lean-proofs/blob/33a6b9a285cb64ac276ce4d0b3a4111b82c972b6/src/latest/ErdosProblems/Erdos339.lean#L1-L25) · Lines 1–25 · credits, toolchain and source paper

8. [Erdos339.lean · erdos_339](https://github.com/plby/lean-proofs/blob/33a6b9a285cb64ac276ce4d0b3a4111b82c972b6/src/latest/ErdosProblems/Erdos339.lean#L456-L457) · Lines 456–457 · theorem statement

9. [Terence Tao · The story of Erdős problem #1026](https://terrytao.wordpress.com/2025/12/08/the-story-of-erdos-problem-126/) · 8 Dec 2025 · formulation, update on Steele and 7 December proofs

10. [Terence Tao · AI contributions to Erdős problems](https://terrytao.wordpress.com/wp-content/uploads/2026/01/ai-contributions-to-erdos-problems.pdf#page=30) · pp. 29–31 · sources for the square case

11. [Tidor, Wang & Yang · 1-color-avoiding paths, special tournaments, and incidence geometry](https://arxiv.org/abs/1608.04153v1) · 2016 preprint · connection to this problem identified in Tao’s account
