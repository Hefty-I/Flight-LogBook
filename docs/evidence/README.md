# Test evidence

Saved output from the test runs, so the results can be checked without running anything.

| File | What it shows | How to regenerate |
|---|---|---|
| `contract-tests.txt` | All 66 contract tests passing: normal, boundary and failure cases, the 8 attack scenarios, and negative tests for unauthorised actions | `cd contracts && npx hardhat test` |
| `oracle-tests.txt` | All 14 oracle tests passing: matching rules, tolerance boundary, ghost flight, evidence hashing, IPFS upload | `cd oracle && node --test --test-reporter=spec "test/*.test.js"` |
| `coverage.txt` | Coverage of the contracts: 97.1% statements, 74.3% branches, 96.6% functions, 98.5% lines (all 66 tests pass under coverage too) | `cd contracts && npx hardhat coverage` (settings in `contracts/.solcover.js`) |
| `../GAS_RESULTS.md` | Gas sheet: baseline against optimized, same inputs | `cd contracts && npm run gas:compare` |

## Screenshots (`../screenshots/`)

Captured on the local Hardhat network after `deploy:local`, `seed:local` and the oracle, using the
seeded demo accounts.

| File | What it shows |
|---|---|
| `01-overview.png` | Public overview in read-only mode (no wallet) |
| `02-student-logbook.png` | Student: progress to licence, flight form, flights with Verified / Mismatch results |
| `03-tx-failed-overlap.png` | Failed transaction: overlapping flight refused, with the reason in plain language |
| `04-tx-confirmed.png` | Confirmed transaction with block number and gas used |
| `05-instructor-sign-queue.png` | Instructor: flights waiting for a signature, time left to sign, batch signing |
| `06-school.png` | School admin: students and aircraft (ICAO24, ADS-B) |
| `07-student-dispute.png` | Student after disputing the oracle's mismatch on flight #3 |
| `08-authority-console.png` | Authority: open dispute, pilots and licences, schools, instructors, licence rules |
| `09-authority-not-eligible.png` | Authority: issuing a licence refused with "Not eligible: Total hours too low" |
| `10-verify-evidence.png` | Public verify page: every evidence file matches its on-chain hash |
