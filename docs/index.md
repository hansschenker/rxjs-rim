---
layout: home
hero:
  name: "RxJS RIM"
  text: "From Business BDD to the Knowledge Graph"
  tagline: "Topology · Family · Strategy · Parameterization"
  actions:
    - theme: brand
      text: Open interactive Explorer
      link: /rim-explorer.html
    - theme: alt
      text: Understand the model
      link: /guide
features:
  - title: Business BDD
    details: Describe the behavior in domain language, without choosing an RxJS operator.
    link: /guide
  - title: Reactive Intention Model
    details: Capture the reactive meaning and trace every decision back to the business clauses.
    link: /cases
  - title: Knowledge Graph
    details: Match a versioned strategy and topology to candidate realizations.
    link: /verification
---

## Four reference cases, one reactive architecture

| Strategy | Behavior when new work arrives | Candidate |
| --- | --- | --- |
| CON.Overlap | Allow overlap, with capacity 2 | mergeMap |
| CON.Latest | Disconnect previous inner, connect latest | switchMap |
| CON.Queue | Queue until the current inner completes | concatMap |
| CON.Ignore | Reject while busy | exhaustMap |

These are curated reference cases. The Explorer is not a natural-language translator and does not run RxJS pipelines. Runtime obligations remain unexecuted.

Created by Hans Schenker with OpenAI ChatGPT (GPT-6.2).
