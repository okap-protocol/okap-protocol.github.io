# OKAP · Open Knowledge Attribution Protocol

Working Draft 0.6 · [中文](../README.md)

[Chinese website](https://okap-protocol.github.io/) · [English website](https://okap-protocol.github.io/en/)

- [White paper](whitepaper.md) · [PDF](whitepaper.pdf)
- [Case 001 — Three names for one formula](case.md)
- [002 — Erdős #339](https://okap-protocol.github.io/en/erdos.html) · [Markdown](erdos.md) · [JSON](erdos.json)
- [003 — Components of language models](https://okap-protocol.github.io/en/architectures.html) · [Markdown](architectures.md) · [JSON](architectures.json)
- [From computer science to the Transformer](https://okap-protocol.github.io/en/foundations.html) · [Illustrative graph and sources](foundations.json)
- [Transformer knowledge graph](demo/graph.json) · [Page retrieval results](demo/results.json)

Use the GitHub Pages site to explore the graph. To run a local copy, start `python3 -m http.server 8000 --bind 127.0.0.1` in the repository root and open the `/en/` path on port 8000.

The two JSON graphs have distinct namespaces. Cite a node with the graph’s namespace and the node’s kind, id and version. The local identifier parallel denotes parallel computing in one graph and the parallel layers of PaLM in the other. See [Section 13.5](https://okap-protocol.github.io/en/whitepaper.html#s13.5).

Tests links an experiment to a method. The experiment record gives the observations and conditions.

## Reviewing the evidence

Use an issue to propose a correction or a pull request to supply evidence. Identify the object by name or ID, give the direction of the relationship, and cite a version and page of the original material. Include the relevant passage or formula. Mark uncertain sources as unresolved.

The historical index covers 31 papers through June 30, 2023. The 17 sample passages come from six later papers. The comparison measures retrieval of selected pages in precomputed development examples. AI-assisted records have not undergone independent expert review and do not establish priority.

The demo matches names and aliases in your browser. Demo entries are not saved or published. Avoid entering sensitive information.

## Registration demo

[Paste text or select an article](https://okap-protocol.github.io/en/foundations.html#register) and check the suggested records against the source before previewing. Supported formats include text-based PDF, DOCX, TXT and Markdown. An in-browser nearest-neighbor classifier selects passages using English and Chinese examples. Results may be incomplete. Refreshing the page clears all demo entries and the temporary signing key. You can download example JSON files manually.

Document readers use [PDF.js 5.4.624](../reader/PDF-LICENSE.txt) and [fflate 0.8.2](../reader/FFLATE-LICENSE.txt).
