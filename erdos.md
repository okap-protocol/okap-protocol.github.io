# 002 · Erdős 第 339 题的证明与文献检索

2003 年的论文已经给出肯定答案。2025 年，研究者借助 GPT‑5 Pro 将这篇论文与题库中当时尚无解答的第 339 题对应起来。2026 年，公开代码库又收录了这项结果的 Lean 形式化文件。

本例按公开文献整理。记录由 OKAP 示例库编制，所列人员并未在此提交登记。

## 1980 · 问题的记载

Paul Erdős & Ronald L. Graham · 问题记载 [4] [1] [2]

设 A 是 r 阶加法基，即每个充分大的正整数都可以写成至多 r 个 A 中元素的和。把恰好 r 个互不相同的 A 中元素相加，所得整数集是否具有正的下密度？这里的下密度指该集合在 1 到 N 中所占比例的下极限。

**依据范围**　1980 年指问题集的年份。作者列为该书的记录者。最早提出时间及个人分工尚未查明。题号沿用 Thomas Bloom 的题库。

## 2003 · 原论文证明

Norbert Hegyvári · François Hennecart · Alain Plagne · 数学证明 [2] [1]

三位作者证明了受限和集的下密度为正。论文还处理了另一项涉及上密度的猜想。本条只对应加法基及下密度的结论。

**依据范围**　依据期刊卷年及摘要核对结论。三人按论文共同署名，材料未说明各自的证明步骤。

- 原论文证明 → 给出解答 → 问题的记载 [2] [1]

## 2025 · 文献检索

Mehtaab Sawhney · 文献检索 [3] [5] [2]

Sawhney 向 GPT‑5 Pro 提供了题目页面截图。检索结果将第 339 题与既有证明联系起来。Sawhney 和 Mark Sellke 在联合报告中记录了检索经过。

**依据范围**　报告以 [Saw25a] 标识该次对话。此处将检索操作、使用的工具和报告署名分列。证明仍归于 2003 年论文的作者。

- 文献检索 → 检索对象 → 问题的记载 [3]

- 文献检索 → 找到 → 原论文证明 [3] [2]

## 2026 · Lean 文件提交

Boris Alexeev · 文件提交 [6] [7] [8]

Boris Alexeev 提交了 Erdos339.lean。文件注明数学证明出自 2003 年的论文，形式化作者栏列出 Codex、GPT-5.6 Sol。定理 erdos_339 的结论为受限和集的下密度大于零。

**依据范围**　此处登记文件提交。已核对文件头和定理陈述，未在本地重新编译。独立核验者及核验日志待补。

- Lean 文件提交 → 引用的证明 → 原论文证明 [7] [8]

## 对照记录 · 第 1026 题的平方数情形

第 339 题所列文献未记载另一份独立证明。第 1026 题提供了另一种情形。同一结论曾通过不同方法得到，随后又查到更早的文献。以下只讨论序列长度为 k² 的情形。

### 命题范围

对 k² 个互异正数构成的序列，可以选出单调子序列，使其和至少为总和的 1/k。Stijn Cambie 猜想 1/k 是最佳保证。据 Tao 补记，后来借助 AI 检索发现，Steele 在 1980 年论文第 12 节已提出同一猜想。 [9]

### 两条证明路径

据 Tao 记述，2025 年 12 月 Boris Alexeev 运行 Aristotle，得到利用矩形装填的 Lean 证明。Koishi Chan 随后给出另一种论证，通过放大构造使用 Erdős–Szekeres 定理。 [9] [10]

### 更早的记录

据 Tao 的回顾，后续常规检索发现 Tidor、Wang 和 Yang 在 2016 年已给出相应论证。另解、独立发现和最早发表是三项不同的判断。 [10] [11]

## 全部文献与定位

1. [Thomas F. Bloom · Erdős Problems](https://www.erdosproblems.com/339) · 第 339 题 · 题面与文献

2. [Hegyvári, Hennecart & Plagne · A proof of two Erdős conjectures on restricted addition and further results](https://doi.org/10.1515/crll.2003.055) · 2003 年 · 第 560 卷，199–220 页 · 摘要第二项猜想

3. [Mehtaab Sawhney & Mark Sellke · Early science acceleration experiments with GPT-5](https://cdn.openai.com/pdf/4a25f921-e4e0-479a-9b38-5367b47e8fd0/early-science-acceleration-experiments-with-gpt-5.pdf#page=26) · §II.2，第 25–26 页 · 既有解答清单及第 339 题检索经过

4. [P. Erdős & R. L. Graham · Old and New Problems and Results in Combinatorial Number Theory](https://cdn.openai.com/pdf/4a25f921-e4e0-479a-9b38-5367b47e8fd0/early-science-acceleration-experiments-with-gpt-5.pdf#page=87) · 1980 年问题集 · 据检索报告第 87 页 [EG80] 转引

5. [Mehtaab Sawhney · Interaction with GPT-5 Pro](https://cdn.openai.com/pdf/4a25f921-e4e0-479a-9b38-5367b47e8fd0/early-science-acceleration-experiments-with-gpt-5.pdf#page=89) · 报告第 89 页 [Saw25a] · 检索对话的署名

6. [Boris Alexeev · Add Erdos339](https://github.com/plby/lean-proofs/commit/9482cc90c4b51c9fa76d43f4920cec3ea6ceb51b) · 2026-08-17 · 初次提交 9482cc9

7. [Erdos339.lean · 33a6b9a](https://github.com/plby/lean-proofs/blob/33a6b9a285cb64ac276ce4d0b3a4111b82c972b6/src/latest/ErdosProblems/Erdos339.lean#L1-L25) · 第 1–25 行 · 署名、工具版本和原始论文

8. [Erdos339.lean · erdos_339](https://github.com/plby/lean-proofs/blob/33a6b9a285cb64ac276ce4d0b3a4111b82c972b6/src/latest/ErdosProblems/Erdos339.lean#L456-L457) · 第 456–457 行 · 形式化命题

9. [Terence Tao · The story of Erdős problem #1026](https://terrytao.wordpress.com/2025/12/08/the-story-of-erdos-problem-126/) · 2025-12-08 · 问题表述、Steele 猜想补记及 12 月 7 日的证明经过

10. [Terence Tao · AI contributions to Erdős problems](https://terrytao.wordpress.com/wp-content/uploads/2026/01/ai-contributions-to-erdos-problems.pdf#page=30) · 第 29–31 页 · 平方数情形的历史线索

11. [Tidor, Wang & Yang · 1-color-avoiding paths, special tournaments, and incidence geometry](https://arxiv.org/abs/1608.04153v1) · 2016 年预印本 · 与此问题的对应关系据 Tao 的回顾
