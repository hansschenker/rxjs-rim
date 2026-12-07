# Verification & provenance

The reference verifier checks the four cases, trace links, parameter categories, candidate rule IDs, topology edges and referenced Operator BDD scenarios. Run `npm run verify`.

The site reads the canonical JSON records during preparation. It embeds them in one standalone HTML file, with no remote runtime dependency. `npm run artifact` generates `artifacts/rim-explorer.html` for offline use.

This version has eight unexecuted runtime obligations. No generated workflow is certified by the Explorer. Runtime tests, TypeScript validation and automatic prose translation are future work.

## Sources

- [Vocabulary v1.0](https://github.com/hansschenker/rxjs-vocabulary/tree/b3bf982dd375bf14e684d2f0c6307a3de7bcb695)
- [Semantic Topology prototype](https://github.com/hansschenker/rxjs-semantic-topology/tree/39930c3eaf4335890c5404d6af717c7f13671049)
- [Operator BDD snapshot](https://github.com/hansschenker/rxjs-bdd/tree/2ff68e4b9c9c7266fd5e8a55cdb1f4939f43b42a)
