# OKAP Case 001 | Three names for one formula

**Draft for public review** · Attributions in this case refer to works and their listed authors.

A paper gives an existing activation function a new name, introduces a trainable extension, and reports experiments in other domains. How should we attribute the work?

In the sources examined here, **SiLU, SiL, and the original form of Swish describe the same function.** An account of the formula should acknowledge its earlier appearances. Using the derivative as an activation function, training a parameter, and conducting new experiments are separate contributions that can each be checked.

The analysis makes no inference about the authors’ motives or worldwide priority. A paper’s author list does not establish who designed each detail.

## 1. Evidence by version

The dates below come from arXiv version histories and Git commits. Each records a particular event. Establishing that a file was publicly accessible by a specific date may also require a public archive or release record.

| ID | Source | What the source establishes |
| --- | --- | --- |
| H0 | Hendrycks and Gimpel, GELU preprint [v1](https://arxiv.org/pdf/1606.08415v1#page=2) and [v2](https://arxiv.org/pdf/1606.08415v2#page=2), [dated](https://arxiv.org/abs/1606.08415) June 27 and July 8, 2016 | Section 2 defines GELU using the Gaussian cumulative distribution function. This review found no passage explicitly naming and defining SiLU in either version. Later additions cannot all be dated to June. |
| H1 | The same authors’ [repository commit dated November 8, 2016](https://github.com/hendrycks/GELUs/commit/690af682fe8d9c8cae1cce455eb23bd8bf3840ab), [PDF at that commit, p. 7, below Figure 7](https://raw.githubusercontent.com/hendrycks/GELUs/690af682fe8d9c8cae1cce455eb23bd8bf3840ab/gelus.pdf#page=7) | This version names SiLU, gives the formula xσ(x), and discusses comparative performance. It bears the earliest date among the explicit descriptions in this set. The commit date alone cannot establish the first public disclosure. |
| E1 | Elfwing, Uchibe, and Doya, [v1, p. 4, equations 9 and 10 and Section 3](https://arxiv.org/pdf/1702.03118v1#page=4), [February 10, 2017](https://arxiv.org/abs/1702.03118) | SiL is zσ(z). The authors also use its derivative as the activation function SiLd1 and report reinforcement learning experiments. |
| R1 | Ramachandran, Zoph, and Le, v1, [October 16, 2017](https://arxiv.org/abs/1710.05941), [p. 1, equation 1](https://arxiv.org/pdf/1710.05941v1#page=1), [p. 2, after Figure 2](https://arxiv.org/pdf/1710.05941v1#page=2), and [p. 8, near Tables 4–8](https://arxiv.org/pdf/1710.05941v1#page=8) | Basic Swish is xσ(x). Page 2 introduces an expression with a factor of 2 and explicitly drops that factor for Swish-β. Page 8 reports an experiment in which β is trained separately for each channel. |
| R2 | The same authors, v2, October 27, 2017, [Section 4](https://arxiv.org/pdf/1710.05941v2#page=5) and [Section 5.2, Tables 4 and 5](https://arxiv.org/pdf/1710.05941v2#page=7) | The main definition becomes xσ(βx). The paper explicitly identifies the β=1 case as equivalent to SiL in E1 and reports results for both fixed and trainable variants. |
| H2 | Hendrycks and Gimpel, [GELU v5, Appendix B, 2023](https://arxiv.org/pdf/1606.08415v5#page=9) | The authors give a retrospective account. R1 and R2 provide direct evidence of when the trainable parameter appeared. |

**Two version differences affect the assessment.**

1. Assigning the first arXiv date to the latest text could place the SiLU description in June 2016. Searching only the two arXiv versions from that year could miss H1 entirely. Both approaches distort the historical record.
2. H2 places the introduction of trainable β in the revised Swish paper. R1 already discusses and tests it on pages 2 and 8. The change in R2 was to make the parameterized version the main definition. This correction to the timeline leaves the evidence in H1 for the basic formula intact.

## 2. Comparing the functions

Let σ(x) = 1/(1 + exp(−x)). The comparison concerns real-valued functions of a real variable. Low-precision implementations and training trajectories fall outside its scope.

- **One function.** Let S(x) = xσ(x). Renaming the input z in E1 to x shows that SiLU in H1, SiL in E1, basic Swish in R1, and Swish-1 in R2 all give S. This conclusion follows directly from the formulas, independently of any citation links.
- **A family and a member.** Let Fβ(x) = xσ(βx). Then F₁ = S. At x = 1, F₂(1) ≈ 0.880797 and S(1) ≈ 0.731059. The full family therefore cannot be identified with that one member. Initializing β to 1 leaves open whether it changes during training.
- **Implementations.** For β ≠ 0, Fβ(x) = S(βx)/β. At β = 0 the right-hand side is undefined, while the left-hand side is x/2. A transformation must carry its conditions of validity. Reusing an existing implementation leaves room for contributions in training design and evaluation.
- **Derivation and use.** S′(x) = σ(x) + xσ(x)(1 − σ(x)). At x = 0, S′(0) = 1/2 and S(0) = 0. Taking the derivative and choosing to use it as an activation function are separate acts. E1 documents the latter choice and the associated experiments.
- **Approximation and exact equality.** Standard GELU uses the standard normal cumulative distribution function Φ. At x = 1, xΦ(x) ≈ 0.841345, which differs from S(1). The GELU paper discusses SiLU, but the two functions are distinct.

## 3. Reviewing a compound claim

The following hypothetical claim was constructed for this review. It is not a statement attributed to any author.

> We originated the basic function and all its parameterized forms and proved that learning the parameter performs better than fixing it.

| Item under review | Assessment | Contributions to retain |
| --- | --- | --- |
| R1 was the first public disclosure of the basic function. | E1 is an earlier public record. It refutes this claim even if the exact publication date of H1 remains unresolved. | The explicit record in H1, the use and experiments in E1, and the implementation and evaluation of the same formula in R1. |
| R1 investigated training β separately for each channel. | R1 supports this directly. Relative to the fixed functions in H1 and E1, this introduces a training choice. | The parameterization and experiments in R1. Worldwide priority remains undetermined. |
| The contribution of parameterization covers every use of the fixed function. | The evidence does not support this scope. The β=1 function has earlier precedents. Running the fixed variant alone makes no use of the training mechanism. | Record the particular variant and its use separately. |
| Training β always improves accuracy. | In R2, Table 4 reports CIFAR-10 accuracy for ResNet of 94.7% with fixed β and 94.5% with trained β. Both WRN entries are 95.5%. These figures refute the claim that every reported value improves. | Retain the measurements by model and dataset. The table reports medians of five runs. It cannot establish that the underlying performance is necessarily worse. |
| The work makes no contribution at all. | The evidence above contradicts this blanket conclusion. | Even with a precedent for the basic formula, the training procedure, experimental design, and results deserve individual review. |

**Example attribution accompanying a publication**

> This work uses the fixed function xσ(x). An archived manuscript by Hendrycks and Gimpel calls it SiLU. Elfwing and colleagues describe the same function as SiL and investigate its use in reinforcement learning. Ramachandran and colleagues evaluate it as Swish across several models and also study a trainable variant. Here the parameter is fixed throughout.

This statement identifies related historical contributions. It makes no claim that the user consulted every paper. When quoting an experimental result, cite the team and table that reported it.

## 4. Checking the assessment under changed assumptions

| Change one condition | Effect on the assessment |
| --- | --- |
| H1 is temporarily unavailable. | Reduce confidence in findings that depend on H1. E1 still refutes the claim that R1 first published the formula. |
| Only page 1 of R1 is available. | The basic function can be matched. Whether R1 includes a parameterized variant remains open. |
| Pages 2 and 8 of R1 become available. | Update the timeline for β while retaining the equivalence of the basic functions. |
| Remove author, institution, and function names, retaining formulas and conditions. | Equivalence is unchanged. Individual attribution remains open. |
| Change β in R2 from fixed at 1 to initialized at 1 and trainable. | The object under review now includes a training procedure. Equivalence throughout training can no longer be assumed. |
| Another team reruns the experiment. | Independent run records support a new validation event. Transcribing the original table preserves the original experimental source. |
| A team attribution is recast as sole authorship by one person. | The author list alone is insufficient. Evidence of the division of work is needed. |
| The result is used to claim exclusive rights. | Supply the known contributions, specific differences, and gaps in the evidence. Questions about rights require a separate assessment. |

These are expected findings from a review of the primary documents and formulas. The review was not an exhaustive historical search and did not measure the accuracy of an automated system.
