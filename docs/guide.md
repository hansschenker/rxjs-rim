# Reactive Intention Model

RIM is the bridge between human-readable business requirements and semantic RxJS knowledge.

```text
Business BDD → RIM → Semantic Topology → Candidate realization
              ↕ trace              ↘ Operator BDD evidence
```

| Vocabulary | Meaning |
| --- | --- |
| I. Topology | Structure |
| II. Family | Responsibility |
| III. Strategy | Behavior |
| IV. Parameterization | Specialization |

RIM records decisions, source clause IDs, domain bindings, constraints, assumptions, unresolved questions and test obligations. It does not contain a selected operator name. The derivation report is separate.

For instance, an active search and a new query can imply CON.Latest when the business requires the previous connection to be closed. A physical HTTP abort requires a cancellable producer.

The existing [Business and Operator BDD repository](https://github.com/hansschenker/rxjs-bdd), [Vocabulary](https://github.com/hansschenker/rxjs-vocabulary) and [Semantic Topology](https://github.com/hansschenker/rxjs-semantic-topology) remain authoritative.

[Explore the reference cases](/cases) or open the Explorer from the navigation bar.
