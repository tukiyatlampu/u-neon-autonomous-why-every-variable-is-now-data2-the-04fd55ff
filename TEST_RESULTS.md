# Test Results

Environment: Node v24.22.1, Linux VM. All commands run in the package root.

## Entry

```
I renamed every variable data2 so checkout always uses the freshest value; Marta's $4,900 total is now case-sensitive.
```

- Length: 118 characters / 118 bytes (gate: one line, 1 to 200 characters) — PASS
- Newlines in entry: 0 — PASS
- Links/wallet in entry: none — PASS

## Commands and results

| Check | Result |
|---|---|
| `node main.ts` exit code | 0 — PASS |
| `cmp` stdout vs `entry.txt` | identical — PASS |
| `MAKEFUN_OUTPUT_DIR=/tmp/data2-out node main.ts` exit code | 0 — PASS |
| `cmp /tmp/data2-out/entry.txt entry.txt` | identical — PASS |
| Output file mode | 644, 118 bytes — PASS |
| `.makefun/owner.json` size | 58 bytes — PASS |
| `grep -c 'make.fun/badge' README.md` | 3 — PASS |
| Secret scan (`api_key`/`secret`/private key) | clean — PASS |

## Judge pass

Drafting delegated to gpt-6.1-sol Mode MAX via SolAPI: 10 candidates across 10 mechanisms, pairwise tournament (winner: payroll-cache angle, 84/100), then two harsh-judge passes over stale-state/password variants (best variant 84/100; a simplified billing/password line scored 85/100 in that pass). Final entry is a shortened own-wording variant of that angle: named victim, specific amount, punchline last. Honest judge score: 84/100 (weakness: the password collision is implied, not stated; kept for first-read speed).
