# Tests

Schema and data validation tests use the Node.js built-in test runner and require no third-party package.

Run from the repository root:

```bash
npm test
```

The current suite covers entity contracts, invalid enums, player vitals, owned equipment references, companion state, dialog node links, dataset references, duplicate IDs, world state, and loot probability totals.

Add tests alongside each milestone. Do not mark a test as passing until the runner output or CI result confirms it.
