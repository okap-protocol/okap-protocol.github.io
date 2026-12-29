# OKAP White Paper V0.6

## Open Knowledge Attribution Protocol

**Jingyang Liu** · [academicjyliu@gmail.com](mailto:academicjyliu@gmail.com)

| Field | Value |
| --- | --- |
| Protocol | Open Knowledge Attribution Protocol |
| Abbreviation | OKAP |
| Version | 0.6.0 |
| Status | Working Draft |
| Type | An open, non-exclusive, extensible protocol for attributing contributions to knowledge |
| Scope | Academic research, technological innovation, engineering design, software, scientific data, and related fields |

---

# 1. Introduction

## 1.1 Background

Generative AI has substantially reduced the cost of producing, combining, and disseminating knowledge. AI systems can reorganize existing knowledge, draw inferences, and express the results in papers, research reports, technical designs, algorithms, and other works.

As people and systems restate and circulate ideas, references to the original sources can disappear. To identify what was already known, who contributed each part, and what the current authors added, a reader may have to consult an extensive historical record.

Earlier results may then be presented again as original work. When contributors repeatedly go unacknowledged, they have less incentive to continue their research and make it public.

Even when a researcher has traced the sources of a result, others often have little means of reusing that work.

## 1.2 Objective

OKAP aims to reduce the cost of tracing sources and attributing contributions by building an open, machine-readable graph of contributions to human knowledge that can evolve over time.

For any given work, a reader should be able to query the graph to answer five questions.

1. What prior knowledge does the work incorporate?
2. Who proposed, proved, validated, or implemented each part?
3. What does this work add?
4. Which primary sources support each attribution?
5. Which relationships remain uncertain or disputed?

## 1.3 Scope

OKAP specifies how to represent, register, query, and exchange knowledge objects, contribution records, attribution claims, and attribution relationships.

The allocation of credit falls outside OKAP. Other networks or protocols may provide that function.

---

# 2. Fundamental Principles

## 2.1 Open Knowledge

In principle, anyone should be free to study, use, share, combine, and build on knowledge. Registering a contribution does not in itself confer exclusive control over the underlying knowledge.

## 2.2 Contribution Declaration

Registrants declare their own contributions, choose what to register and at what level of detail, and take responsibility for their declarations. Registration imposes no uniform minimum level of detail or degree of novelty.

## 2.3 Contribution-Level Attribution

The unit of attribution is a specific contribution. A single work may contain several distinct contributions by different individuals or organizations.

## 2.4 Automated Attribution

AI systems may extract knowledge objects, search for precedents, compare registered contributions and suggest attributions and relationships based on the evidence. The same attribution rules apply to manual and AI-assisted registration.

## 2.5 Non-exclusive Attribution

Attribution confers no ownership of knowledge. Identifying the original contributor leaves others free to use, validate, extend, and reimplement the knowledge in question.

## 2.6 Public Attribution

Private study, internal research, and internal development carry no mandatory reporting obligations under OKAP. Individuals and organizations that adopt OKAP should meet the applicable attribution obligations when they formally publish a work or apply for exclusive intellectual property rights.

## 2.7 Open-World Assumption

Knowledge may exist even if the registry has no record of it. Uncertainty about one object or relationship does not prevent registration or attribution of others that have been identified.

## 2.8 Multi-party Attribution

A knowledge object may have several independent contributors and discovery events. Different parties may have historical priority in different respects. A complex object need not have a single designated originator.

## 2.9 Progressive Evolution

A knowledge genealogy may begin as a coarse, incomplete account. Participants can add detail, fill gaps, and correct errors over time.

## 2.10 Extensibility

A modular architecture allows the protocol to accommodate new types of knowledge, contributions, and relationships, as well as new domain specifications and validation mechanisms.

---

# 3. Core Data Model

OKAP defines three core entities and a relationship layer.

## 3.1 Knowledge Object

A knowledge object describes an idea, result, or other unit of knowledge. Its description alone does not determine who contributed it.

| Type identifier | Definition |
| --- | --- |
| Concept | A new concept or abstract object |
| Definition | A precise definition of a concept |
| Proposition | A statement that can be true or false |
| Theorem | A mathematical result with a proof |
| Principle | A general regularity or law |
| Hypothesis | A scientific hypothesis awaiting testing |
| Model | A theoretical or computational model |
| Method | A research or engineering method |
| Algorithm | An executable computational procedure |
| Finding | An experimental or observational finding |
| Dataset | A data resource of independent value |
| Implementation | An engineering implementation of independent value |

An object may have multiple type labels. The set of types is extensible.

## 3.2 Contribution Record

A contribution record describes a specific piece of work on a knowledge object. Several records may refer to the same object.

| Category | Types of contribution |
| --- | --- |
| Knowledge Creation | Proposing, discovering, defining, constructing, proving, deriving, generalizing, specializing, extending, improving, optimizing, or combining |
| Knowledge Validation | Validation, independent reproduction, formal verification, measurement, cross-validation, falsification, testing the limits of applicability, or robustness testing |
| Knowledge Application | Implementation, application, systems integration, technology transfer, benchmarking, or engineering for practical use |

Validation and application may each be registered independently.

Suppose A states a proposition P, B supplies proof M1, C supplies a different proof M2, and D formally verifies M2. Each of these four contributions may have its own record.

## 3.3 Attribution Claim

An attribution claim identifies who made a contribution. The claimant and the contributor may be different parties.

| Field | Meaning |
| --- | --- |
| Claim ID | Identifier of the attribution claim |
| Claimant | Individual or organization making the claim |
| Contributor | Party to whom the claim attributes the contribution. Mark an unidentified historical contributor as unknown |
| Contribution ID | Reference to the corresponding contribution record |
| Claimed Role | Role attributed to the contributor |
| Supporting Evidence | Source materials and specific locations within them |
| Priority Evidence | Dates, records, and materials supporting a claim of priority, where applicable |
| Attribution Status | State of review or dispute for this claim |

A contribution record may have several associated attribution claims.

## 3.4 Attribution Relationship

Relationships connect knowledge objects and contribution records within or across these categories. Evidence about attribution may refer directly to the attribution claim in question. Each relationship runs from source to target. Record both endpoints, the type and the known evidence. Cite specific versions as described in Section 13.

| Relationship | Meaning |
| --- | --- |
| Uses | Uses the target |
| Derived From | Follows from a derivation based on the target |
| Extends | Extends the target |
| Generalizes | Gives a more general form of the target |
| Specializes | Gives a special case of the target |
| Combines | Incorporates the target in a combination |
| Tests | Examines a method, configuration or proposition |
| Supports | Provides evidence for the stated claim under specified conditions |
| Contradicts | Reports an observation inconsistent with a prediction of the claim under the stated conditions |
| Refutes | Provides grounds sufficient to disprove a specific proposition |
| Reproduces | Independently reproduces the target result under stated criteria |
| Implements | Implements the target |
| Applied To | Is applied to the target |
| Independently Rediscovered | Records an independent rediscovery of the target |
| Equivalent To | Is equivalent to the target under stated conditions |
| Refines | Gives a more precise account of the target |
| Decomposes Into | Has the target as a constituent part |
| Overlaps With | Shares some content with the target |
| Consolidates | Brings the target into a unified account |

Similarity, intellectual lineage, and evidence of actual reliance on a source must be distinguished.

## 3.5 Experiments and Conclusions

Use Tests to link an experiment to each item examined. Record the method, conditions, controls, metrics and observations. Negative results, lack of improvement and unsuccessful replication attempts are all eligible for registration. Tests carries no implication about the outcome.

An interpretation of the results should identify the particular proposition, conditions and evidence. A failed replication alone does not establish that the proposition is false. A record may contain only the test and its observations.

For example, model B runs faster than model A on the same test set but has lower accuracy. Link the experiment to both models. Assess time and accuracy separately. Neither observation establishes an overall ranking.

Preserve the original wording when importing a legacy Validates relationship. Where the material documents only a test, a separate Tests link may be added. Do not infer support for a claim from the legacy label alone.

---

# 4. Formal Representation

Knowledge objects should support multiple machine-readable representations.

## 4.1 Forms of Representation

- **Natural Language** covers descriptions in ordinary language.
- **Mathematical** covers mathematical expressions and formal proofs.
- **Computational** covers algorithms, pseudocode, and source code.
- **Structured Data** covers data organized according to a defined structure.
- **Empirical Record** covers experiments and observations.

## 4.2 Levels of Representation

**Level 1 — Fully Formalized**

A machine can check the representation by evaluating a mathematical proof, executing code, or performing formal verification.

**Level 2 — Structured**

The representation uses standard fields, variables, conditions, and structured natural language.

**Level 3 — Semantic**

A natural language description allows AI systems to interpret and compare meanings.

Knowledge remains eligible for registration even when full formalization is currently impractical.

## 4.3 Multiple Representations of One Object

A knowledge object may have several names, notations, and representations. Each representation may point to its original source.

When different representations are confirmed to refer to the same object, retain the source, date, and associated contribution records of each.

## 4.4 Conditions of Applicability

A representation should preserve assumptions, parameters, scope, and limitations that affect its meaning.

For example, if algorithms A and B produce identical outputs for a given class of inputs, their functional equivalence may be recorded for that class. Their computational steps, complexity, and implementations require separate comparisons.

## 4.5 Locating Evidence

| Material | Examples of source locators |
| --- | --- |
| Paper or report | Document identifier, version, section, equation number, or table number |
| Software | Repository, commit, file, and function |
| Dataset | Dataset identifier, version, subset, or record number |
| Experiment | Experiment identifier, run conditions, and measurement record |
| Historical document | Holding institution, archival reference, volume and page, or location of a facsimile |

If only the work can be identified, a reference to the work as a whole is sufficient for initial registration. A precise location may be added later.

---

# 5. Knowledge Genealogy

## 5.1 Definition

Knowledge objects, contribution records, attribution claims, and attribution relationships together form the Knowledge Contribution Graph, also called the knowledge genealogy.

## 5.2 Completeness

OKAP permits incomplete genealogies. Sources may be missing, contributors unknown, and relationships unresolved. Several accounts of the same history may coexist.

A work may be cited before it has been registered. Third parties may add historical contributions without the participation of the original contributors.

## 5.3 Granularity

The following levels illustrate possible units of description.

- G0 — Field
- G1 — Topic
- G2 — Family of related knowledge objects
- G3 — Individual knowledge object
- G4 — Specific contribution in fine detail

Each discipline may use a hierarchy suited to its subject matter.

## 5.4 Resolution Status

Resolution status is independent of granularity.

| Status | Meaning |
| --- | --- |
| Identified | The knowledge object has been clearly identified |
| Partially Resolved | Some content or relationships have been established |
| Unresolved | The object cannot yet be identified with confidence |
| Contested | Interpretations differ or attribution is disputed |

## 5.5 Progressive Refinement

When dividing a broad object into finer units, a registry should follow these principles.

1. Retain the original object.
2. Establish parent–child relationships.
3. Preserve the history of refinements.
4. Prevent automatic inheritance of unconfirmed attributions.
5. Allow further decomposition, merging, and correction.

## 5.6 Non-destructive Evolution

The knowledge genealogy is versioned. Refinements, mergers, corrections, and withdrawals should preserve the original identifiers, versions, changes, and dates. Historical records must never be overwritten without a trace.

---

# 6. Contribution Extraction

## 6.1 Objective

Identify distinct contributions in papers, research reports, patent materials, algorithm specifications, source code, experimental records, and other sources.

Extraction should distinguish prior knowledge, additions claimed by the authors, validation work, and applications. Flag uncertain items separately.

## 6.2 Methods

Contributions may be extracted manually, with AI assistance, or through automated batch processing.

Indicate whether an item comes from an explicit statement by the original author, a third party’s reconstruction from historical sources, or an AI inference.

## 6.3 Output

| Item | Content |
| --- | --- |
| Knowledge Objects | Objects involved in the work |
| Contribution Records | Specific contributions extracted |
| Prior Work | Known sources and candidate precedents |
| Attribution Relationships | Established relationships and those awaiting review |
| Supporting Evidence | Primary materials and locations within them |
| Uncertainty | Unresolved objects or relationships and reasons for uncertainty |

If the evidence does not establish individual roles, the record may retain the author list and team information for the work.

## 6.4 Example

Paper B uses method M from paper A. The authors of B modify one step of M and conduct a controlled experiment on dataset D.

The following items can be extracted separately from paper B.

1. Method M and its source, paper A.
2. The specific modification to M.
3. Dataset D and its source.
4. The conditions and results of the controlled experiment.

The authors of B may declare the methodological improvement and the experimental work separately.

---

# 7. Knowledge Attribution Engine

## 7.1 Objective

Compare each registered contribution with the selected precedents using the original declarations, cited versions and supporting materials. A node’s position, size and visibility have no bearing on attribution.

A contribution difference describes a change relative to a specified precedent. Compare methods, conditions, proofs, implementations, experiments and data separately. An independent experiment can be a new contribution even when the method is unchanged.

## 7.2 Automated Procedure

1. Extract knowledge objects and claims of contribution.
2. Search the existing knowledge genealogy and external literature.
3. Compare the current work with prior knowledge.
4. Distinguish prior contributions, new contributions, validation, and application.
5. Record attributions, sources, and unresolved questions.
6. Generate an Attribution Report.

## 7.3 Match Types

| Type | Meaning |
| --- | --- |
| Exact Match | The content is identical |
| Semantic Equivalence | The meanings are equivalent under stated conditions |
| Logical Entailment | One statement follows from another |
| Partial Overlap | Part of the content is shared |

Determining actual sources and independent discovery requires a separate assessment of the evidence.

## 7.4 Attribution Report

For each contribution, the report lists four items.

- **Attribution** identifies prior contributions and their contributors.
- **Increment** describes the reference work, the current work, and the specific difference.
- **Evidence** specifies materials, versions, locations, and the scope of the search.
- **Uncertainty** records open questions and conflicting evidence.

## 7.5 Automated Assessment Status

| Status | Meaning |
| --- | --- |
| Attributed | A prior contribution and its source have been identified |
| Increment Identified | An addition has been identified relative to the listed precedents |
| No Increment Detected | This comparison found no addition |
| Uncertain | The available evidence is insufficient for a determination |

## 7.6 Basis for Assessment

AI systems should state their reasons and cite supporting evidence. A similarity score alone cannot establish actual reliance on a source.

Failure to find a precedent within the scope of a search cannot establish that a work was the first of its kind.

---

# 8. Attribution and Historical Disputes

## 8.1 Multi-party Attribution

A knowledge object may have several independent contributors and several types of contribution records. There is no requirement to designate a sole originator.

## 8.2 Historical Dates

An attribution claim may record several events in the history of a contribution.

- **Discovery Time** — when the discovery was made.
- **Documentation Time** — when it was recorded in a document.
- **Communication Time** — when it was communicated to others.
- **Publication Time** — when it was made public.
- **Registration Time** — when it was registered under the protocol.

Each entry may give a precise date, a time range, or an unknown value, together with supporting evidence.

## 8.3 Distinct Questions of Attribution

Three questions must be kept separate.

- **Knowledge Priority** — who has priority for a result?
- **Contribution Attribution** — who did the specific work?
- **Knowledge Influence** — how did one contribution influence another?

The registration date establishes only when the entry was made. It cannot stand in for the date of discovery or publication.

## 8.4 Independent Discovery

Suppose B independently rediscovers a proposition that A had already proposed.

- Retain A’s existing contribution and priority records.
- B may record the independent rediscovery.
- If B develops a new proof, record the proof separately.
- If B formally verifies the result, record the verification separately.

Independent rediscovery neither automatically establishes priority for the original result nor rules out other new contributions.

## 8.5 Dispute Status

- **Established** — sufficient evidence supports the claim.
- **Supported** — substantial evidence favors the claim.
- **Contested** — the claim is subject to substantive dispute.
- **Unresolved** — a determination cannot yet be made.
- **Superseded** — later evidence or a decision has revised the earlier assessment.

## 8.6 Correcting the Historical Record

A paper published by A in 2000 describes a method. A report that B made public in 1995 is subsequently found to contain an explicit account of the same method.

The registry may add B’s contribution and revise the earliest known public record. Whether A consulted B’s report still requires separate evidence. Retain A’s subsequent experiments, proofs, and implementations as distinct contributions.

---

# 9. Maintaining the Knowledge Genealogy

## 9.1 Public Records

All registrations in the knowledge genealogy are public. Sections 10 and 12 govern contact details and confidential materials. Every public record remains individually retrievable, citable and exchangeable regardless of the extent of the change, search ranking or graph display. Registrants may issue corrections or withdrawals under Section 10.3.

## 9.2 Community Maintenance

Community members may add sources, link records, refine objects or propose corrections based on registrations and original materials. Each edit should identify who made it, when, the records and versions involved, what changed and the known evidence.

Different interpretations of the same relationship may coexist with their respective evidence. Later assessments should cite the relevant records and must preserve other parties’ declarations.

## 9.3 AI-Assisted Analysis

AI systems may identify knowledge objects, construct a draft genealogy and suggest matches and precedents from registrations and public materials. Label candidate relationships with their origin and evidence for community review. A suggested relationship must not be attributed to a registrant who did not declare it.

## 9.4 Contribution Differences and Graph Display

The graph presents individual registrations and their relationships. A summary must not replace individual declarations. Compare registrations under Section 7 and list the precedents, versions and specific differences. An outstanding comparison must not be treated as a finding of zero difference.

For readability, a view may temporarily hide records showing small changes relative to specified precedents. State the filter, show the number of hidden records and provide a way to expand them all. Identifier lookup, unfiltered search and full exports must include these records.

Suppose A registers a method, B changes one parameter and C repeats the experiment on a new dataset. A view of the method’s evolution may temporarily collapse B’s record. If C used B’s configuration, C must still cite the specific version registered by B.

Preserve the original links when collapsing records. Hiding B must not turn C’s reference to B into a direct reference to A.

## 9.5 Curation History

By default, additions, refinements and corrections leave an edit history. Curators may separately register their work as a contribution. Curation does not change the attribution of the knowledge described.

---

# 10. Registration and Certification

## 10.1 Registration Methods

- **Manual Registration** — the registrant writes the contribution declaration directly.
- **AI-assisted Registration** — an AI system extracts contributions from the supplied materials. The registrant confirms the declaration before submission.
- **Historical Registration** — a third party records a prior contribution from historical documents or other materials.

## 10.2 Registration Contents

A registrant should specify the following items.

1. The knowledge object or work being registered.
2. The specific contribution and the role claimed.
3. The registrant and any known contributors.
4. Known upstream sources and supporting materials.

At submission, the registrant must explicitly identify and confirm the contributor for each item. For personal or team declarations, give a name, alias or organization. A historical entry must cite its source and explicitly mark the contributor as unknown if the evidence does not identify one.

Individuals and teams declaring their own contributions may mark an unidentified upstream source as unknown.

The registry preserves the original declaration and assigns a record identifier, a registration time, and version information.

The registrant states the primary contribution and the conditions under which it applies. When filing on behalf of another person, the registrant identifies both parties separately. Contact details are optional and kept apart from public records by default.

A conjecture or proposition may be registered on its own. Proofs and counterexamples may follow as separate records. Experiments with negative, null or unsuccessful replication results should retain their methods, conditions and observations.

AI-assisted registration preserves the original claim and locates candidate evidence in the supplied materials. Missing evidence may be added later. The registrant reviews and confirms the submission.

## 10.3 Registration and Review

A public record may be cited as soon as it is registered. Registration requires no prior comparison with earlier work, automated review, expert assessment, or certification of originality.

Registrants may supplement, correct, or withdraw their declarations. Others may submit additional evidence or objections.

Review findings should refer to the particular claim and version examined. They must never replace the registrant’s original declaration.

## 10.4 Certification

Registration and certification must remain separate.

An organization offering certification follows its published rules. A certificate should identify the subject, scope, evidence, certifying organization, and date.

For example, a certificate may confirm that a particular version of a paper describes method M. The certificate covers that fact alone. Historical priority for M requires a separate review.

## 10.5 Registrant Identifiers and Signatures

A public key fingerprint can identify a signing key across registries. The recommended fingerprint uses SHA-256 over the DER encoding of the public key’s SubjectPublicKeyInfo structure. It includes the algorithm name and hexadecimal digest. Hashes of names, email addresses or telephone numbers do not authenticate identity.

The signed payload should cover the full identifier in Section 13.3, version, registrant, primary claim, contributor, sources, relationships and registration time. Revisions should reference the preceding version. The signing profile should specify canonicalization, character encoding, algorithms and signature format.

One implementation uses RFC 8785 JSON canonicalization and UTF-8 encoding. It signs the protocol identifier and record with ECDSA P-256 and SHA-256. The recipient reconstructs the signed bytes, checks the public key fingerprint and verifies the signature. The registrant retains the private key.

A signature binds a particular record version to a signing key. Personal identity, institutional affiliation and the contribution itself require separate checks. A third party signs for its own act of filing. To identify a signer, check the fingerprint through an independent channel or verify an identity credential.

When rotating keys, sign the transition with both keys where possible. If the old key is lost or revoked, retain its fingerprint, the effective time and the basis for recovery. Mark continuity as unresolved if it cannot be verified.

## 10.6 Distributed Evidence of Registration

Independent registries can store and exchange signed records. A publicly verifiable log is recommended when third parties need to check inclusion and timing. A blockchain can periodically publish a commitment to a batch of records.

One implementation uses canonicalized signed records as leaf inputs to a Merkle tree constructed under RFC 9162, Section 2.1. The registry publishes the root, tree size and batch identifier and returns an inclusion proof. For blockchain publication, the receipt also identifies the network, transaction and confirming block.

The verifier checks the signature, reconstructs the root from the inclusion proof and compares it with the published value. This establishes that the record existed by the time the batch was confirmed. Registration, publication and historical priority require separate evidence.

Contact details, private keys, unpublished materials and digests that permit inference of personal information must stay off chain. Corrections and withdrawals reference the original record. Registration requires neither a blockchain wallet nor an on-chain transaction or fee.

---

# 11. Adjudication

## 11.1 Role of Independent Bodies

Independent bodies acting in the public interest may hear disputes over the attribution of contributions to knowledge.

Their remit may include disputes concerning the following matters.

- Automated attribution by AI systems.
- Originality.
- The respective contributions of several parties.
- Independent discovery.
- Historical priority.
- Relationships of intellectual lineage.

## 11.2 Review Procedure

1. The applicant identifies the disputed record, its version, and the specific issue.
2. The parties submit their materials.
3. The adjudicating body selects experts in the relevant field.
4. The experts conduct independent reviews.
5. The body prepares an assessment report and publishes the portions of the decision that may be disclosed.

## 11.3 Scope of a Decision

The assessment should address a specific attribution claim. Other contribution records in the same work remain unaffected if they fall outside the dispute.

An issue may remain unresolved when the evidence is insufficient.

## 11.4 Decision Record

The record should identify the adjudicating body, disputed issue, evidence, applicable rules, findings, and date.

Other platforms implementing OKAP may verify the decision. New evidence may justify a revision. The historical record must be retained.

## 11.5 Institutional Independence

The standards committee, registry operators, AI analysis providers, and public-interest adjudicators should maintain organizational independence and keep their interests separate.

The standards committee develops and maintains the standard. Individual cases fall outside its remit.

---

# 12. Public Attribution Obligation

## 12.1 Responsible Parties

The individual or organization formally publishing a work or claiming exclusive rights bears the attribution obligation. The obligation applies equally to work produced with or without AI assistance, including AI-generated work.

OKAP does not require AI developers to establish whether their training data contained particular knowledge or to disclose model weights or internal reasoning processes.

## 12.2 Triggering Events

**Formal publication**

- Academic papers.
- Formal research reports.
- Public technical reports.
- Other forms of formal publication specified by the protocol.

**Claims of exclusive rights**

- Patent applications.
- Other applicable applications for exclusive intellectual property rights.

Confidential submissions and restricted access may be used for unpublished patent applications to prevent premature disclosure.

## 12.3 Attribution Requirements

Publishers and applicants who adopt OKAP should perform the following tasks.

1. Identify known upstream contributions incorporated in the work and cite their sources.
2. Describe the specific contributions claimed by the individual or organization.
3. Flag unresolved or disputed attributions.

These tasks may be performed manually or automated using compatible tools.

For claims of exclusive rights, an itemized account may list the knowledge involved, prior sources, and the scope of each claim. The attribution report does not determine the existence or scope of any rights.

## 12.4 Private Use

Private study, internal research, and internal development carry no mandatory attribution reporting obligation under OKAP.

## 12.5 Effect of the Protocol

Individuals and organizations adopt OKAP voluntarily. The protocol has no automatic legal force in any jurisdiction. Registering a contribution leaves existing license terms unchanged.

---

# 13. Interoperability

OKAP allows reuse of existing identifiers, metadata, knowledge representation standards, and retrieval systems.

| Project or standard | Potential use |
| --- | --- |
| OpenNovelty, NoveltyAgent | Contribution extraction and searches for precedents |
| ORKG | Structured research knowledge graphs |
| Nanopublications | Machine-readable statements and their provenance |
| W3C PROV | Provenance, activities, and responsible agents |
| Web Annotation | Locating text passages and other evidence |
| OpenAlex | Indexing scholarly works and authors |
| DataCite | Resource identifiers and metadata |

## 13.1 Principles

1. Give preference to established, stable standards where available.
2. Support external identifiers for knowledge objects.
3. Support external contributor identities.
4. Support machine-readable relationships.
5. Allow different AI tools to generate reports in a common OKAP format.
6. Allow registries to exchange contribution records.

## 13.2 Record Exchange

When exchanging records, preserve the following information.

- Original record identifier, version, originating platform, and timestamp.
- Registrant, claimant, contributors, and their respective roles.
- Knowledge object, contribution, and conditions of applicability.
- Relationship identifier, type, direction, references to both endpoints and applicable conditions.
- Evidence, review status, objections, and links between revisions.

A record relayed by other platforms should retain its original provenance. Citations to the same material on several platforms count as one source of evidence.

## 13.3 Cross-Registry Identifiers

Each registry maintains its own namespace. A registry should generate a random UUID at creation and retain it. Records keep their namespace and identifiers across changes of server, domain or operator.

| Field | Rule |
| --- | --- |
| namespace | Namespace of the registry where the record originated |
| kind | Object, Contribution, Claim or Relationship |
| id | Local identifier unique within the namespace and kind. Never reassign it |
| version | Version of this record. Each revision creates a new version, cites its predecessor and preserves access to prior versions |

The first three fields identify a record. Cite the version as well when referring to specific content. Distinguish the record version from the protocol version and the edition of any source. A source address may accompany a reference to aid retrieval.

## 13.4 Cross-Registry References and Exchange

1. Relays and mirrors preserve the original identifier, version and declaration. A recipient may assign a local index.
2. Copies with the same identifier, version and original content may share a single stored record. Retain the provenance of each copy.
3. If the identifier and version match but original contents differ, retain both and flag the conflict. Check the sources and any available signatures. Arrival order must not determine which copy prevails.
4. Independently filed records retain their identifiers. Use Equivalent To to document the conditions and evidence for equivalence. Equivalence neither transfers attribution nor establishes actual reliance.
5. Label translations with their language and source version. Retain the original reference when changing the display language. A translation must preserve the original declaration as a separate source.
6. Keep a complete reference when its target is unavailable. Resolve it when the record becomes available. Registries can maintain separate indexes without a central numbering authority.

## 13.5 Example

Let A and B stand for two registry namespaces. In A, (A, Object, parallel, 1) denotes parallel computing. In B, (B, Object, parallel, 1) denotes the parallel layer structure in PaLM. A recipient retains both records. The shared local identifier alone cannot establish identity.

If B cites version 1 of the record from A, its reference remains (A, Object, parallel, 1) when A publishes version 2. A new relationship filed by B receives a relationship identifier in B’s namespace.

---

# 14. Extensibility & Governance

## 14.1 Four-Layer Structure

| Layer | Name | Responsibility |
| --- | --- | --- |
| L1 | Core Protocol | Core data structures and basic rules |
| L2 | Ontology Registry | Knowledge and relationship types |
| L3 | Domain Extensions | Discipline-specific extensions |
| L4 | Governance & Evolution | Standards governance and version management |

## 14.2 Extensions

The following elements may be extended over time.

- Knowledge Object Type
- Contribution Type
- Relationship Type
- Domain Profile
- Validation Extension

Globally unique namespaces prevent identifier collisions across domains. Third parties may define extensions and should state their versions and compatibility.

## 14.3 Standards Committee

The proposed OKAP Standards Committee would have the following responsibilities.

- Maintain the core protocol.
- Manage the knowledge ontology.
- Maintain attribution rules.
- Specify interfaces for AI tools.
- Manage domain extensions.
- Maintain version compatibility.

The standards process uses public requests for comments (RFCs), technical review, public discussion, and committee votes.

Any individual or organization that complies with the protocol may operate an independent registry.

## 14.4 Version Management

OKAP uses semantic versioning.

- **Major** — incompatible changes to core semantics.
- **Minor** — compatible additions of types and features.
- **Patch** — corrections to definitions and documentation.

Earlier published versions of the standard should remain available.

---

# 15. Reference Architecture

Each layer of the reference architecture may be implemented independently. A platform may implement any subset of the layers.

### Layer 1 — Contribution Extraction

Extracts objects and contributions from papers, code, reports, and experimental materials. It may integrate OpenNovelty, ORKG, and other tools, including AI systems.

### Layer 2 — Knowledge Registry

Stores persistent records of knowledge objects, contributions, identities, sources, and relationships. It may support Nanopublications and W3C PROV.

### Layer 3 — Knowledge Genealogy

Maintains the genealogy over time. It supports different levels of detail, unresolved references, refinement, merging, and links involving multiple parties.

### Layer 4 — Attribution Engine

Compares registered contributions and their sources to identify prior work, additions and unresolved questions.

### Layer 5 — Curation Engine

Helps the community add sources, maintain relationships, track revisions and select what to display.

### Layer 6 — Certification & Adjudication

Connects to independent services for certification, appeals, and human assessment.

### Layer 7 — External Integration

Connects to scholarly publishing, patent filing, and other systems for formal publication.

---

# 16. Implementation Roadmap

Each domain may develop its own genealogy independently. The following phases may proceed in parallel.

## Phase 1 — Core Specification

Define the core entities, identifiers, relationship semantics, source records, and versioning rules.

## Phase 2 — Domain Knowledge Graph Prototype

Build an initial genealogy from public literature, code, data, and experimental records in the field.

Give priority to widely used or influential knowledge and to cases of disputed attribution. Allow broad descriptions and unresolved sources.

## Phase 3 — AI Attribution Prototype

Integrate existing tools for contribution extraction and novelty analysis.

Trace the same set of works manually and with AI assistance. Compare elapsed time, missed precedents, incorrect attributions, and the amount of human review required.

## Phase 4 — Community Curation

Support community maintenance. AI systems may suggest an initial graph and candidate relationships for the community to examine and extend.

## Phase 5 — Certification & Adjudication

Organizations may establish independent services for certification, appeals, and public-interest adjudication as needed.

## Phase 6 — External Adoption

Enable organizations involved in scholarly publishing, research, software development, and intellectual property to connect to the protocol and exchange attribution records.

---

# 17. Open Issues

Future RFCs and domain specifications will address the following questions.

1. How should services resolve cross-registry references, migrate namespaces and handle conflicts?
2. Which exchange formats and version compatibility rules should registries use?
3. How should each domain classify objects, choose granularity, and determine equivalence?
4. How should records express the precision of historical dates and the evidence for them?
5. What evidence and conditions establish equivalence across disciplines?
6. How should coverage of the genealogy and the accuracy of attributions be evaluated?
7. How should the accuracy and coverage of AI suggestions be evaluated?
8. How should unpublished work and patent application materials be kept confidential?
9. How should adjudicating bodies recognize one another’s decisions?
10. What implementation rules should apply to different types of publishers and registries?

---

# 18. Final Statement

The long-term goal of OKAP is an open, verifiable, continually evolving global graph of contributions to knowledge.

Any individual or organization may help build the genealogy, register contributions, supply missing sources for existing knowledge, and supplement or correct attributions.

Once a source has been traced, later researchers, authors, and reviewers can cite the resulting attribution record.
