# Four Concurrency reference cases

The Business BDD clauses and their stable IDs live in [concurrency.rim.json](concurrency.rim.json). They are readable BDD, not inputs to the restricted Convertible BDD parser. Each case is independent. A manual interpretation supplies a single normalized RIM record; the candidate selection then uses the pinned RST variant subset. The [derivation report](concurrency.derivations.json) is intentionally separate.

```text
Business BDD (domain intention)
    ↓ manual interpretation + trace
RIM (canonical reactive intention)
    ↓ candidate rule matching
Implementation candidate
    ↓ compare referenced Operator BDD and independent obligations
Future executable verification
```

| Case | Strategy | Candidate |
| --- | --- | --- |
| Overlap | CON.Overlap | mergeMap(executeRequest, 2) |
| Latest | CON.Latest | switchMap(executeRequest) |
| Queue | CON.Queue | concatMap(executeRequest) |
| Ignore | CON.Ignore | exhaustMap(executeRequest) |

All four describe an external first-order 1 → 1 transformation with dynamic expansion and flattening internally. The graph's fused-operator variants use Dynamic Expansion as their lookup topology; both patterns are retained in the RIM and checked against the implementation's graph edges.

The overlap fixture deliberately specifies a maximum of two connections and queues work at capacity; this is an example-specific business requirement, not an RxJS default. The other cases do not add a concurrency argument to their candidate API. The producer is invoked only when the chosen policy admits an outer value. For latest, physical cancellation of external effects requires producer cooperation.

No operator name is stored in a RIM case. The domain bindings name the source, producer and output symbol; they are not runnable functions. The examples are not claims of complete specification or runtime conformance.

## Verification

Run `node verify.mjs` from the repository root. This verifies the stored reference data and matching rules without network access. It does not implement the full JSON Schema standard; [rim.schema.json](../spec/rim.schema.json) is supplied for consumers using a JSON Schema 2020-12 validator. The evidence is a pinned snapshot, not live retrieval. The next milestone is to derive executable tests independently from these business obligations and check emissions, subscription intervals, producer admission and teardown. Do not confuse a selected candidate with a verified workflow.

## Attribution

Hans Schenker and OpenAI ChatGPT (GPT-6.2): collaborative semantic model and reference examples.
