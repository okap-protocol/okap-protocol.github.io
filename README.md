# OKAP · Open Knowledge Attribution Protocol

开放知识贡献归属协议 V0.6 工作草案。 · [English](en/README.md)

[中文网站](https://okap-protocol.github.io/) · [English website](https://okap-protocol.github.io/en/)

- [白皮书](whitepaper.md) · [PDF](whitepaper.pdf)
- [SiLU、SiL 与 Swish 的定义及贡献归属](case.md)
- [002 — Erdős 第 339 题](https://okap-protocol.github.io/erdos.html) · [Markdown](erdos.md) · [JSON](erdos.json)
- [003 — 语言模型架构](https://okap-protocol.github.io/architectures.html) · [Markdown](architectures.md) · [JSON](architectures.json)
- [从计算机科学到 Transformer](https://okap-protocol.github.io/foundations.html) · [谱系示例与出处](foundations.json)
- [Transformer 专题数据](demo/graph.json) · [检索对照数据](demo/results.json)

网站通过 GitHub Pages 发布。本地预览时，在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1` 即可通过本机 8000 端口访问。

## 资料范围

计算机科学谱系以 2022 年的 Firefox 翻译扩展为例。虚线框中的基础领域仅列举代表性实例。虚线箭头表示背景联系，不作为直接继承关系的证据。

Transformer 专题收录截至 2023 年 6 月 30 日的 31 篇论文。检索样例另取自此后发表的 6 篇论文，共 17 个片段。对照结果仅反映指定证据页的检出情况。

谱系由 AI 依据公开资料编录，未经独立专家复核。所列日期和出处不构成优先权认定。

两个谱系的 JSON 文件各有独立的 namespace。引用节点时，连同节点的 kind、id 和 version 一并保留。基础谱系的 parallel 表示并行计算，专题谱系的 parallel 表示 PaLM 的并行层结构。两条记录的引用示例见[白皮书 §13.5](https://okap-protocol.github.io/whitepaper.html#s13.5)。

实验与受测方法之间用 Tests 关联。测量值和适用条件见实验记录。

## 复核与补充

可通过 Issue 提出异议，或通过 Pull Request 补充材料。请注明对象名称或 ID、关系方向、资料版本、页码及所依据的文字或公式。来源尚未查明时可标为待查。

名称与别名匹配在浏览器内完成。登记示例不会保存或公开提交。请勿填写敏感信息。

## 登记示例

[粘贴文字或选择文章](https://okap-protocol.github.io/foundations.html#register)，核对候选记录及出处后确认。支持带文字层的 PDF、DOCX、TXT 和 Markdown。浏览器内的近邻分类器根据中英文示例筛选原文。长文可能有遗漏，候选结果未经核验。记录和临时签名密钥仅在本页有效，刷新后清除。可自行下载示例 JSON。

文件解析使用 [PDF.js 5.4.624](reader/PDF-LICENSE.txt) 和 [fflate 0.8.2](reader/FFLATE-LICENSE.txt)。
