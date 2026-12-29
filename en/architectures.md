# 003 · How language models reuse architectural components

The Llama 2, Mistral 7B and Qwen2 papers all describe grouped-query attention (GQA). Their accounts differ in the model sizes and implementation details they cover. This graph traces three components to the passages documenting their use.

These illustrative records were compiled by OKAP from public sources. The people named did not submit them.

## 2021 · RoPE

Jianlin Su et al. · Describes [2]

The RoFormer paper describes rotary position embedding. Rotating the query and key by their positions makes their dot product depend on the relative offset.

**Scope**　This entry uses the 2021 preprint. Model papers can cite other editions of the work.

## 2023 · GQA

Joshua Ainslie et al. · Describes [4] [3]

Query heads are divided into groups. Each group shares one key head and one value head. A single group gives Shazeer’s 2019 multi-query attention. One group per query head gives multi-head attention.

**Scope**　The paper also describes how to convert existing checkpoints. The adoption records below cover only the attention structure.

## 2020 · Sliding window

Iz Beltagy · Matthew E. Peters · Arman Cohan · Describes [5]

In Longformer’s local attention, each token attends to a fixed neighborhood on both sides. The window moves with the token.

**Scope**　This is one precedent cited by Mistral. The earliest use of sliding windows is outside the scope of this case.

## 2023-02 · LLaMA

Hugo Touvron et al. · Uses [6] [2]

LLaMA applies RoPE in each layer. The architecture section cites Su et al. for the method.

**Scope**　The citation identifies a method. Code reuse would require separate documentation.

- LLaMA → uses in every layer → RoPE [6]

## 2024-07 · Qwen2

An Yang et al. · Uses [11] [4] [2]

The Qwen2 report lists GQA and RoPE in its architecture section, citing Ainslie et al. and Su et al. respectively.

**Scope**　The report cites the 2024 edition for RoPE. The graph links the method to its 2021 preprint while retaining the year cited by the report.

- Qwen2 → uses → RoPE [11]

- Qwen2 → uses → GQA [11]

## 2023-07 · Llama 2

Hugo Touvron et al. · Uses [7] [8] [4]

In Table 1 the GQA column is checked for 34B and 70B. It is unchecked for 7B and 13B.

**Scope**　This entry covers the two configurations marked for GQA. The table alone does not establish which checkpoints were released.

- Llama 2 → (34B and 70B) uses → GQA [7] [8]

## 2023-10 · Mistral 7B

Albert Q. Jiang et al. · Uses [9] [10] [5] [4]

Mistral 7B combines GQA and sliding-window attention. The window size is 4,096 per layer, with a causal mask restricting attention to one direction.

**Scope**　The paper cites both Child et al. and Beltagy et al. for sliding windows. Only the latter branch is expanded here. Longformer and Mistral use different window directions.

- Mistral 7B → uses → GQA [9] [10]

- Mistral 7B → uses a causal variant of → Sliding window [9] [10] [5]

## Curation and evidence for links

Sebastian Raschka compiled a timeline of architectural components across research teams. This case follows his distinction between documented use and structural similarity. Each link above refers to the relevant model paper.

### Curation

Raschka’s survey guided the selection of examples. Method and model entries follow the papers’ bylines. The survey is cited here for its account of relationships between teams. [1]

### Shared component

Both Mistral 7B and Qwen2 use GQA. This fact alone cannot establish that Qwen2 took GQA from Mistral 7B. Each model links to the method paper. [9] [11]

### Model scope

Extending the Llama 2 record to the whole family would include 7B and 13B. Table 1 shows where that inference fails. [7]

## Sources and locators

1. [Sebastian Raschka · How US and Chinese LLMs Build on Each Other](https://magazine.sebastianraschka.com/p/how-us-and-chinese-llms-build-on) · 12 Dec 2026 · Figure 1 and its legend

2. [Su et al. · RoFormer](https://arxiv.org/pdf/2104.09864v1#page=4) · §3.2 · rotary position embedding

3. [Shazeer · Fast Transformer Decoding](https://arxiv.org/pdf/1911.02150v1#page=5) · §3 · multi-query attention

4. [Ainslie et al. · GQA](https://arxiv.org/pdf/2305.13245v1#page=2) · §2.2, Fig. 2 · grouping query heads

5. [Beltagy, Peters & Cohan · Longformer](https://arxiv.org/pdf/2004.05150v1#page=3) · §3.1, Fig. 2 · sliding window

6. [Touvron et al. · LLaMA](https://arxiv.org/pdf/2302.13971v1#page=3) · §2.2 · cites Su et al. (2021)

7. [Touvron et al. · Llama 2](https://arxiv.org/pdf/2307.09288v1#page=6) · Table 1 · GQA by model size

8. [Touvron et al. · Llama 2](https://arxiv.org/pdf/2307.09288v1#page=4) · p. 4 · citation to Ainslie et al.

9. [Jiang et al. · Mistral 7B](https://arxiv.org/pdf/2310.06825v1#page=1) · pp. 1–2 · GQA, SWA and window size

10. [Jiang et al. · Mistral 7B](https://arxiv.org/pdf/2310.06825v1#page=8) · References [1], [3] and [6]

11. [Yang et al. · Qwen2 Technical Report](https://arxiv.org/pdf/2407.10671v1#page=4) · §2.2 · architecture and references
