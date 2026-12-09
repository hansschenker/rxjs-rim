# RxJS — Reactive Intention Model (RIM)

### From Business BDD to the RxJS Knowledge Graph

Created by **Hans Schenker with the help of OpenAI ChatGPT (GPT-6.2)**, which contributed the Reactive Intention Model, the distinction between Business BDD and Operator BDD, the semantic bridge, the initial reference cases and their verification design.

**Version 0.1.0 · M03 of the RxJS Agent endeavour · RxJS 7.8.2 · 7 December 2026**

## RIM-centric architecture — 9 December 2026

**RIM is the semantic objective; RIL is the typed construction infrastructure.** The current research project is the [RxJS Construction Engine](https://github.com/hansschenker/rxjs-construction-engine). An autonomous RxJS Agent remains a future objective.

RIL-03 introduces **RIM v0.2.0, the linear-workflow profile**, with versioned portable intention nodes, explicit dependencies, symbolic binding declarations and an output node. It is independent of concrete RxJS operator selection and does not require fabricated BDD clauses.

| Profile | Scope | Artifacts |
| --- | --- | --- |
| v0.1.0 concurrency reference | Four BDD-derived concurrency cases | [Original schema](spec/rim.schema.json) and [reference cases](examples/concurrency.rim.json) |
| v0.2.0 linear workflow | One array source and zero or more projections/prefix-retention nodes | [Schema](spec/linear-workflow.schema.json), [DoubleNumbers](examples/double-numbers.linear.rim.json), [contract](LINEAR-WORKFLOW.md) |

The original concurrency schema, cases, traces, derivations and evidence remain unchanged. The two versioned profiles coexist; the new linear profile is not yet a universal replacement or a migration of concurrency cases. The [RIL implementation](https://github.com/hansschenker/rxjs-ril) constructs and validates the v0.2 profile and resolves the separate runtime environment. Native RxJS realization and behavioral verification are later milestones.

## Original RIM v0.1 mission

The Reactive Intention Model is a small, machine-readable intermediate representation of the reactive meaning of a business specification. It describes what the computation must do, using our four canonical RxJS vocabularies, without prescribing an operator name.

> BDD describes the intention. RIM captures the reactive meaning. The Knowledge Graph supplies the candidate solutions. The Agent composes the implementation.

```mermaid
flowchart TD
  B["Business BDD · domain-dependent intention"] --> R["RIM · normalized reactive intention"]
  R --> K["Semantic Topology · Knowledge Graph"]
  K --> C["Candidate realization"]
  O["Operator BDD · behavioral contracts"] --> V["Compare requirements and contracts"]
  B --> V
  C --> V
  V --> P["Candidate pipeline · later Agent stage"]
```

The Agent's long-term goal is to derive and verify RxJS pipelines from business intentions. RIM is one small step toward that goal, not a running Agent or an automatic natural-language translator.

## 1. Reuse, do not reinvent

| Existing project | Responsibility |
| --- | --- |
| [rxjs-bdd](https://github.com/hansschenker/rxjs-bdd) | Readable and Convertible BDD, formal grammar, AST, Machine Semantic Model, Mealy DSL, operator BDD contracts |
| [rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary) | Canonical Topology, Family, Strategy, Parameterization |
| [rxjs-semantic-topology](https://github.com/hansschenker/rxjs-semantic-topology) | Knowledge Graph, strategy relationships and candidate inference |
| [rxjs-rim](https://github.com/hansschenker/rxjs-rim) | Traceable representation of reactive intentions |
| [rxjs-agent](https://github.com/hansschenker/rxjs-agent) | Future integration, pipeline construction and verification |

The Machine Semantic Model in rxjs-bdd represents state, input events, transitions and ordered actions. RIM complements it by representing reactive orchestration: required topology, behavioral strategy, specialization and constraints. RIM neither replaces that machine model nor introduces a competing BDD grammar.

## 2. The two semantic levels of BDD

Business BDD:

```gherkin
Given a search request is active
When a new search request arrives
Then disconnect the previous search
And execute the new search
```

Reactive meaning: `CON.Latest`.

Operator BDD, as represented in [switchMap.feature](https://github.com/hansschenker/rxjs-bdd/blob/2ff68e4b9c9c7266fd5e8a55cdb1f4939f43b42a/spec/convertible/switchMap.feature):

```gherkin
Given subscription.active == true
And inner.active == true
When source.next(value)
Then inner.unsubscribe()
And inner.subscribe(project(value))
```

The semantic bridge binds the business vocabulary to the reactive vocabulary. A request is an outer value; a request execution is an inner connection; a result is an inner notification. Unsubscription stops forwarding through the connection; physical cancellation of external work depends on producer teardown.

## 3. The four vocabularies in RIM

| Vocabulary | Role |
| --- | --- |
| I. Topology | Structure — external ports and typed internal patterns |
| II. Family | Responsibility — e.g. CON |
| III. Strategy | Behavior — e.g. CON.Latest |
| IV. Parameterization | Specialization — e.g. sel = executeRequest |

```text
RIM = ⟨ Topology, Family, Strategy, Parameterization ⟩
      + business trace + domain bindings + constraints + unresolved decisions
```

The four vocabularies are reused from their canonical source; they are not redefined here. RIM records an interpreted intention, not an implementation or proof. One business workflow may eventually require several intentions connected through typed ports. The initial model deliberately represents one orchestration intention per case.

## 4. The first reference experiment

Four independent Business BDD scenarios describe the same situation: request A is active and request B arrives.

| Business intention | Strategy | Candidate from the Knowledge Graph |
| --- | --- | --- |
| Allow overlap, up to two active executions; queue at capacity | CON.Overlap | mergeMap |
| Disconnect the previous inner and execute the latest | CON.Latest | switchMap |
| Queue new work until the current execution completes | CON.Queue | concatMap |
| Ignore new work while busy | CON.Ignore | exhaustMap |

The shared external topology is 1 → 1 (first-order Request* to Result*); the typed structural patterns are Dynamic Expansion and Flattening. Their conceptual decomposition does not imply that eager map followed by a flattening operator is behaviorally equivalent to the corresponding fused operator.

The examples are manually interpreted, with explicit BDD-to-RIM trace links. They use a request source and an inner producer supplied by the domain. They do not require UI, networking, a particular scheduler, or shared execution.

## 5. Repository artifacts

- [Model schema](spec/rim.schema.json) — JSON Schema for the restricted v0.1 reference model.
- [Reference cases](examples/concurrency.rim.json) — Business BDD, normalized intentions and independently stated obligations.
- [Reference explanations](examples/README.md) — reading the four cases and scope.
- [Knowledge evidence](evidence/concurrency.json) — a pinned subset of the real RST graph and rules, plus Operator BDD scenario references.
- [Derivation report](examples/concurrency.derivations.json) — candidate lookup results kept separate from RIM.
- `verify.mjs` — dependency-free structural and candidate-reference checks.

Run with Node.js:

```sh
node verify.mjs
```

These checks examine trace IDs, canonical identifiers, parameter keys, local evidence and candidate derivations. They are not a full JSON Schema validator, a BDD parser, TypeScript checker or RxJS runtime verification suite.

## Interactive documentation

The VitePress site introduces the model and the standalone RIM Explorer presents the four canonical cases side by side with their derivations and evidence.

```sh
npm install
npm run docs:dev
```

To generate an offline HTML artifact without installing dependencies, run `node scripts/prepare-docs.mjs` and open `artifacts/rim-explorer.html`. See [documentation instructions](docs/README.md).

## 6. Development principle

M02 (Semantic Topology) remains an evolving prototype. M03 can challenge it through a bounded, verifiable use case. Do not try to complete all 55 strategies before testing this small bridge.

Proposed next steps: review the four hand-derived reference cases; independently verify their emission, subscription and teardown behavior with TestScheduler and test producers; then add a deterministic interface for retrieving candidates from RST and, eventually, an LLM-assisted normalizer from Business BDD to RIM.

This first repository version does not automatically interpret prose, execute a pipeline, prove conformance, or extend the existing Convertible BDD grammar.

## Contributors

- **Hans Schenker** — First Principles direction, original RxJS Agent idea, architectural intuition and iterative refinement.
- **OpenAI ChatGPT (GPT-6.2)** — AI-assisted RIM architecture, Business BDD / Operator BDD distinction, semantic bridge, schema, reference cases and verification design.

This attribution records the collaboration, not an assertion of an AI GitHub account.

---

**The business case changes. The RxJS machine remains the same.**
