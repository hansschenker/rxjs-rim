# Four Concurrency reference cases

**Given** a consumer is connected and request A is active.  
**When** request B arrives.  
**Then** the business intention determines the strategy.

| Strategy | Behavior | Candidate |
| --- | --- | --- |
| CON.Overlap | Allow two concurrent executions; queue at capacity | mergeMap(executeRequest, 2) |
| CON.Latest | Disconnect A and connect B | switchMap(executeRequest) |
| CON.Queue | Queue B until A successfully completes | concatMap(executeRequest) |
| CON.Ignore | Reject B without invoking its producer | exhaustMap(executeRequest) |

The primary value topology is 1 → 1, with Dynamic Expansion and Flattening as internal structural patterns. A fused mapping operator may differ from an eager map followed by flattening in projection timing and admission.

Use the [interactive Explorer](/rim-explorer.html) to view the actual BDD clauses, canonical intentions, parameter bindings, matched rules, operator BDD excerpts, and outstanding verification obligations. The diagrams illustrate connection shapes; they are not measured execution traces.

Source: [concurrency.rim.json](https://github.com/hansschenker/rxjs-rim/blob/main/examples/concurrency.rim.json) and [derivation report](https://github.com/hansschenker/rxjs-rim/blob/main/examples/concurrency.derivations.json).
