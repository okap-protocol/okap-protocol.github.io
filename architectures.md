# 003 · 语言模型架构中的方法沿用

Llama 2、Mistral 7B 和 Qwen2 的论文都提到分组查询注意力（GQA）。三份文献对适用型号和实现细节的说明各有不同。下图选取三项方法，逐条列出采用依据。

本例按公开文献整理。记录由 OKAP 示例库编制，所列人员并未在此提交登记。

## 2021 · RoPE

苏剑林等 · 方法文献 [2]

RoFormer 论文给出旋转位置嵌入。查询向量和键向量按各自位置旋转，二者的内积随相对位置变化。

**依据范围**　所引版本为 2021 年预印本。模型论文可能引用同一工作的其他版本。

## 2023 · GQA

Joshua Ainslie 等 · 方法文献 [4] [3]

将查询头分成若干组，同组共用一组键和值。所有查询头只分一组时，对应 Shazeer 在 2019 年描述的多查询注意力。每个查询头单独成组时，对应多头注意力。

**依据范围**　论文还给出从已有模型转换的训练方法。下列采用关系仅指注意力结构。

## 2020 · 滑动窗口注意力

Iz Beltagy · Matthew E. Peters · Arman Cohan · 方法文献 [5]

Longformer 的局部注意力让每个位置关注左右两侧固定范围内的词元。窗口随位置移动。

**依据范围**　此处选取 Mistral 论文引用的一项先例。滑动窗口的最早出处未作考订。

## 2023-02 · LLaMA

Hugo Touvron 等 · 方法采用 [6] [2]

LLaMA 在每一层使用 RoPE。论文在说明该选择时引用了 Su 等人的工作。

**依据范围**　这条引用说明了方法来源。代码是否复用需要另行查证。

- LLaMA → 各层采用 → RoPE [6]

## 2024-07 · Qwen2

An Yang 等 · 方法采用 [11] [4] [2]

Qwen2 技术报告在架构一节列出 GQA 与 RoPE，分别引用 Ainslie 等人和 Su 等人的工作。

**依据范围**　报告对 RoPE 引用的是 2024 年版本。这里按方法关联到 2021 年预印本，保留原报告的引用年份。

- Qwen2 → 采用 → RoPE [11]

- Qwen2 → 采用 → GQA [11]

## 2023-07 · Llama 2

Hugo Touvron 等 · 方法采用 [7] [8] [4]

表 1 的 GQA 栏中，34B 和 70B 两行有勾选，7B 和 13B 两行没有勾选。

**依据范围**　本条只涵盖表中列出的两种采用 GQA 的配置。表格本身不能说明各型号的发布情况。

- Llama 2 → 34B、70B 采用 → GQA [7] [8]

## 2023-10 · Mistral 7B

Albert Q. Jiang 等 · 方法采用 [9] [10] [5] [4]

Mistral 7B 同时采用 GQA 和滑动窗口注意力。单层窗口大小为 4096。因果掩码限制了可见方向。

**依据范围**　论文对滑动窗口同时引用 Child 等人和 Beltagy 等人。这里只展开后者。两项工作中的窗口方向不同。

- Mistral 7B → 采用 → GQA [9] [10]

- Mistral 7B → 采用因果窗口 → 滑动窗口注意力 [9] [10] [5]

## 资料整理与关系认定

Sebastian Raschka 整理了不同研究团队采用模型组件的时间线。本文沿用他对明确记载和结构相似的区分。图中连线均列出对应论文的依据。

### 整理工作

图中方法和模型的署名取自各篇论文。跨团队的沿用关系参考 Raschka 的整理，具体出处见其文章图 1 及图例。 [1]

### 共同采用

Mistral 7B 和 Qwen2 均采用 GQA。仅凭这一点，不能认定 Qwen2 从 Mistral 7B 引入了 GQA。图中各自连接到方法文献。 [9] [11]

### 版本范围

若把 Llama 2 的记录扩大到整个系列，便会把 7B 和 13B 也列入。表 1 可直接用来检查这一误差。 [7]

## 全部文献与定位

1. [Sebastian Raschka · How US and Chinese LLMs Build on Each Other](https://magazine.sebastianraschka.com/p/how-us-and-chinese-llms-build-on) · 2026-12-12 · 图 1 及图例说明

2. [Su et al. · RoFormer](https://arxiv.org/pdf/2104.09864v1#page=4) · §3.2 · 旋转位置嵌入

3. [Shazeer · Fast Transformer Decoding](https://arxiv.org/pdf/1911.02150v1#page=5) · §3 · 多查询注意力

4. [Ainslie et al. · GQA](https://arxiv.org/pdf/2305.13245v1#page=2) · §2.2、图 2 · 查询头分组

5. [Beltagy, Peters & Cohan · Longformer](https://arxiv.org/pdf/2004.05150v1#page=3) · §3.1、图 2 · 滑动窗口

6. [Touvron et al. · LLaMA](https://arxiv.org/pdf/2302.13971v1#page=3) · §2.2 · 引用 Su 等人（2021）

7. [Touvron et al. · Llama 2](https://arxiv.org/pdf/2307.09288v1#page=6) · 表 1 · 各参数规模的 GQA 配置

8. [Touvron et al. · Llama 2](https://arxiv.org/pdf/2307.09288v1#page=4) · 第 4 页 · 引用 Ainslie 等人

9. [Jiang et al. · Mistral 7B](https://arxiv.org/pdf/2310.06825v1#page=1) · 第 1–2 页 · GQA、SWA 及窗口大小

10. [Jiang et al. · Mistral 7B](https://arxiv.org/pdf/2310.06825v1#page=8) · 参考文献 [1]、[3]、[6]

11. [Yang et al. · Qwen2 Technical Report](https://arxiv.org/pdf/2407.10671v1#page=4) · §2.2 · 模型架构及文献引用
