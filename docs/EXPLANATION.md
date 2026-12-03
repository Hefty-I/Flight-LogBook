# Explanation of the Project

**FlightProof: a student guide in simple words**

This guide explains everything about our project: what it is, why we built it, which tools we used,
how every part works, how to run it from zero, what to show in the demo, and how to answer the
questions you will be asked. Read it from top to bottom once, then use it as a checklist on demo day.

---

## 1. The project in one minute

**FlightProof is a pilot logbook that nobody can fake.**

- A **student pilot** writes down each training flight (date, time, airports, aircraft).
- Their **instructor** signs it, to say "yes, I was there".
- A small program called the **oracle** then checks the flight against **real aircraft tracking data**
  from the internet (the OpenSky Network). Planes broadcast their position while flying, so we can see
  whether that plane really flew at that time.
- If the data matches, the flight is **Verified**. If the plane was not in the air, it is a
  **Mismatch** and does not count.
- When the student has enough verified hours, the **aviation authority** of their country gives them a
  **licence**. Other countries can then **check and recognise** that licence against their own rules.

Everything important is stored on a **blockchain**, so nobody (not the student, not the school, not even
the government office) can secretly change the records later.

## 2. The problem we are solving

A pilot licence depends on **flight hours**. For example, you need at least 40 hours of flying for a
private pilot licence. But those hours are written in a logbook by the student and signed by people who
may not be honest. Real cases:

| Where | What happened |
|---|---|
| Pakistan, 2020 | The government said 262 of 860 pilots had "dubious" licences. Europe's aviation agency (EASA) then banned PIA from flying to Europe. |
| India, 2011–2017 | A flying school's chief instructor wrote fake flying hours for trainees. Some officials of the regulator (DGCA) were arrested. DGCA then checked logbooks **by hand** against air traffic control records and fuel bills. |
| USA, 2026 | The FAA cancelled a charter company's certificate, saying it faked training records for at least 10 pilots. |

Two big lessons:
1. The best way to catch fake hours is to **compare them with independent data** (like India did by
   hand). We do this **automatically** with real tracking data.
2. Sometimes the **regulator itself** cannot be trusted. So our rules are written in code that even the
   regulator cannot skip.

## 3. Why we used a blockchain

Ask yourself: "Why not just a normal database?"

- **Many parties who don't trust each other** need the same record: students, instructors, schools,
  regulators of different countries, airlines. Whoever owns a normal database could change it.
- On a blockchain, **every change is public and permanent**, and nobody owns the data alone.
- **Rules run as code** (smart contracts). The code will not give a licence to someone without enough
  hours, no matter who asks.
- **Other countries can check directly**: a foreign regulator reads the same record instead of trusting
  a scanned PDF.

**What we do NOT put on the blockchain:** names, ID card numbers, medical data, big files. Only wallet
addresses (random-looking IDs), flight details, statuses, totals and **hashes** (fingerprints of files).

## 4. Words you must know (glossary)

| Word | Simple meaning |
|---|---|
| **Blockchain** | A shared record book copied on many computers. Once something is written, it cannot be secretly changed. |
| **Ethereum** | The blockchain we use. It can run programs called smart contracts. |
| **Smart contract** | A program stored on the blockchain. It holds data and enforces rules automatically. |
| **Solidity** | The programming language for Ethereum smart contracts. |
| **Transaction** | A request that changes something on the blockchain (e.g. "log this flight"). It must be signed by a wallet and it costs gas. |
| **Gas** | The "fuel" (fee) for a transaction. More work = more gas. We tried to use as little as possible. |
| **Wallet / MetaMask** | A browser extension that holds your account (address + private key) and signs transactions. |
| **Address** | Your public account ID, like `0x2361…1E8f`. Safe to share. |
| **Private key / seed phrase** | The secret that controls an account. **Never share it, never commit it to GitHub.** |
| **Hardhat** | A tool for developers: compiles contracts, runs tests, and runs a **local blockchain** on your own computer. |
| **Local blockchain** | A private test blockchain running on your laptop (`npx hardhat node`). Free and fast, perfect for the demo. |
| **Testnet (Sepolia)** | A public test blockchain with free "fake" ETH. We prepared for it but run the demo locally. |
| **OpenZeppelin** | A trusted library of ready-made, security-checked contract code. We used two parts: `AccessControl` (roles) and `Pausable` (emergency stop). |
| **Inheritance** | One contract "extends" another and gets all its features, like a child getting traits from a parent. |
| **Abstract contract** | A "parent-only" contract: it is never deployed alone, only inherited. |
| **Interface** | A short "menu" listing the functions another contract offers, so contracts can talk to each other. |
| **Modifier** | A check that runs before a function, e.g. "only the authority admin can call this". |
| **Custom error** | A named error like `AircraftBusy`. Cheaper than error text, and the website turns it into a friendly message. |
| **Event** | A log message a contract writes, e.g. `FlightSigned`. Programs (like our oracle) can listen for it. |
| **Oracle** | A program that brings outside data (here: real flight tracks) onto the blockchain. |
| **ADS-B** | A signal most aircraft broadcast with their position. Receivers on the ground hear it. |
| **OpenSky Network** | A free research network that collects ADS-B signals and offers them through an API. |
| **ICAO24** | Each aircraft's unique transponder code, e.g. `3c6444`. Unique worldwide. |
| **ICAO airport code** | 4-letter airport code, e.g. `EDFE`. |
| **Hash (keccak256)** | A fingerprint of a file. If even one letter of the file changes, the fingerprint changes completely. |
| **IPFS / Pinata** | A storage network for files. Files are found by their content fingerprint. Pinata is a service that stores files on IPFS. |
| **ABI** | A file describing a contract's functions, so the website and oracle know how to call it. |
| **ethers.js** | The JavaScript library our website and oracle use to talk to the blockchain. |
| **React / Vite** | The tools we used to build the website. |

## 5. Who uses FlightProof (the roles)

Let's follow one student, **Sara**.

| Role | Real-life meaning | What they can do in FlightProof |
|---|---|---|
| **Authority** | The country's aviation regulator (like Pakistan's CAA, the USA's FAA) | Registers schools and instructors, decides disputes, gives licences, recognises foreign licences, sets its own rules |
| **Consortium** | All authorities together | Vote to let a new country join, or to suspend a dishonest one (majority wins) |
| **Flight school** | The academy where Sara trains | Registers its students and its aircraft |
| **Instructor** | Sara's teacher | Signs Sara's flights |
| **Student pilot** | Sara | Logs flights, disputes wrong results, asks other countries to recognise her licence |
| **Oracle** | Our checking program | Checks each signed flight against OpenSky and writes the result |
| **Public verifier** | An airline that wants to hire Sara | Opens the "Verify a pilot" page. **No wallet needed.** |

**One wallet = one role.** The same wallet cannot be both a student and an instructor, so nobody can sign
their own flights.

## 6. How it works, step by step

![Figure 1. How FlightProof works: components, data flow and trust boundaries](diagrams/architecture.png)

Follow the numbers in the picture:

1. **Sara logs a flight** on the website: aircraft, date and time (UTC), duration, from and to
   airports, and solo / cross-country / night. MetaMask asks her to confirm. The contract checks the
   details and saves the flight as **Logged**.
2. **Her instructor signs it.** The flight becomes **Signed**. The instructor can sign many flights at
   once (this saves gas).
3. The contract writes an **event** called `FlightSigned`. Our **oracle** is watching for it.
4. The **oracle asks OpenSky**: "Which flights did aircraft `3c6444` make around that time?"
5. The oracle compares the answers and **saves an evidence file** (what was claimed, what OpenSky
   said, and the decision). It calculates the file's **hash** (fingerprint).
6. The oracle **writes the result on the blockchain**: Match → **Verified**, no data for a plane
   without ADS-B → **Attested**, or wrong → **Mismatch**. The hash is stored too.
7. When Sara has enough hours, **the authority issues her licence**. The contract **refuses** if the
   hours are not enough. Later, another country can **validate** her licence, but only if her
   logbook also meets **their** rules.
8. **Anyone can check**: the website downloads the evidence file, recalculates the fingerprint and
   compares it with the one on the blockchain. If someone changed the file, the check fails.

### The life of a flight

```
Logged ──instructor signs (within 7 days)──► Signed ──oracle: MATCH───► Verified   (counts, proven by ADS-B)
   │                                            │  ──oracle: NO DATA─► Attested   (counts; plane has no ADS-B)
   │                                            │  ──oracle: MISMATCH► Mismatch ──student disputes (30 days)──► Disputed
   │                                            │                                  authority accepts ──► Attested
   │                                            │                                  authority rejects ──► Rejected
   │                                            └── oracle silent for 14 days ──► Attested (safety net)
   └── never signed after 7 days, old mismatches, rejected flights ──► Closed (time slot freed)
```

### What counts for a licence

The rules are per country. In our demo:

| Rule | Authority A (FAA-style) | Authority B (EASA-style) |
|---|---|---|
| Total hours | 40 h | 45 h |
| With an instructor (dual) | 20 h | 25 h |
| Solo | 10 h | 10 h |
| Cross-country | 5 h | 5 h |
| Hours proven by ADS-B | at least 60% | at least 60% |

So the **same logbook** with 40 hours is enough for A but **not** for B. That shows the cross-border idea.

## 7. The tools we used and why

| Part | Tool | Why we chose it |
|---|---|---|
| Smart contracts | **Solidity 0.8.24** | The standard language for Ethereum |
| Development and tests | **Hardhat 2** | Compiles, tests, runs a local chain, measures gas |
| Ready-made security code | **OpenZeppelin v5** | Checked by experts; we only used roles and pause |
| Tests | **Mocha + Chai** (inside Hardhat) | Write tests in TypeScript; can "time travel" the chain |
| Oracle | **Node.js 22 + ethers v6** | Simple to listen for events and send transactions |
| Flight data | **OpenSky Network API** | Free, real ADS-B data, made for research |
| File storage | **IPFS via Pinata** (optional) | Evidence files stored by fingerprint |
| Website | **React + Vite + ethers v6** | Fast to build; ethers talks to MetaMask |
| Wallet | **MetaMask** | The most common Ethereum wallet |
| Diagrams | SVG files rendered to PNG | Sharp pictures for the report |

## 8. A tour of the project folders

```
flightproof/
  contracts/        smart contracts, tests, and scripts (Hardhat project)
  oracle/           the checking program (Node.js)
  frontend/         the website (React)
  shared/           things all parts need: contract addresses, ABIs, demo flights
  docs/             report, architecture, gas results, diagrams, this guide
  README.md         short instructions
```

### contracts/

| File | What it does |
|---|---|
| `contracts/base/AccessBase.sol` | Parent of everything: roles and the emergency pause (uses OpenZeppelin) |
| `contracts/base/AuthorityScoped.sol` | Second parent: "only this country's admin can do this", and one pause switch for the whole system |
| `contracts/interfaces/*.sol` | Small "menus" so the contracts can talk to each other |
| `contracts/AuthorityRegistry.sol` | Countries, their rules, voting to add or suspend a country |
| `contracts/TrainingRegistry.sol` | Schools, instructors, students, aircraft |
| `contracts/FlightLog.sol` | The logbook: flights, signing, oracle results, disputes |
| `contracts/LicenceManager.sol` | Licences and cross-border recognition |
| `contracts/baseline/BaselineFlightLog.sol` | A deliberately "naive" copy of FlightLog, **only for the gas comparison** |
| `test/*.test.ts` | 66 automatic tests, including 8 attack stories |
| `scripts/deploy.ts` | Puts the contracts on the chain and saves their addresses |
| `scripts/seed-demo.ts` | Fills the chain with demo data (countries, school, people, aircraft, 2 flights) |
| `scripts/show-status.ts` | Prints all flights and their status |
| `scripts/gas-compare.ts` | Measures gas of the naive vs optimized version and writes `docs/GAS_RESULTS.md` |

### oracle/

| File | What it does |
|---|---|
| `src/index.js` | Main loop: find signed flights → ask OpenSky → decide → write result |
| `src/opensky.js` | Talks to OpenSky (live mode) or reads a recorded file (fixture mode) |
| `src/matcher.js` | The decision rules (Match / No data / Mismatch) |
| `src/evidence.js` | Builds the evidence file and its hash, uploads to IPFS if configured |
| `src/record.js` | Saves real OpenSky flights into a file for offline demos |
| `fixtures/opensky/3c6444.json` | Recorded flight data for the demo aircraft (synthetic sample in OpenSky's format) |
| `test/*.test.js` | 14 automatic tests |

### frontend/

| File | What it does |
|---|---|
| `src/context/FlightProofContext.jsx` | Connects to MetaMask or reads the chain without a wallet; tracks transactions |
| `src/hooks/useRoles.js` | Asks the contracts which roles the connected wallet has |
| `src/pages/Overview.jsx` | Home page: big numbers, authorities and their rules |
| `src/pages/StudentPage.jsx` | "My logbook" |
| `src/pages/InstructorPage.jsx` | "Sign flights" |
| `src/pages/SchoolPage.jsx` | "My school" |
| `src/pages/AuthorityPage.jsx` | "Authority" console |
| `src/pages/VerifyPage.jsx` | "Verify a pilot" (public) |
| `src/components/TxPanel.jsx` | The box showing each transaction: waiting → confirmed (gas) or failed (reason) |
| `src/lib/errors.js` | Turns contract errors into plain sentences |

## 9. The smart contracts, explained simply

![Figure 2. Contract inheritance and how the contracts talk](diagrams/contracts.png)

### Inheritance (the family tree)

- `AccessBase` is the **grandparent**: it gives every contract roles and an emergency pause.
- `AuthorityRegistry` inherits from it directly.
- `AuthorityScoped` is the **parent** of the other three. It adds "only this country's admin" and one
  **master pause switch**: pausing the AuthorityRegistry stops all contracts at once.
- We used inheritance so we **write these checks once** instead of copying them into four contracts.

### AuthorityRegistry: the countries

- The deployer adds the first countries ("founding authorities") and then **seals** the setup. After
  that, the deployer has **no power** over membership.
- A country can **propose** adding a new country or suspending a dishonest one. Others **vote**. More
  than half must say yes.
- A country can change **its own** rules, but never below the **ICAO minimum of 40 hours**.

### TrainingRegistry: schools, people and planes

- **Authorities** register schools and instructors. **Schools** register students and aircraft. This
  split stops a dishonest school from inventing fake instructors.
- Each aircraft (ICAO24 code) can only be registered **once in the world**.
- **One wallet, one role.**

### FlightLog: the logbook (the heart of the project)

- Checks every new flight: registered student, aircraft from their own school, 1–720 minutes, already
  landed, logged within 3 days.
- **Time slots:** each day is cut into 144 pieces of 10 minutes, stored as bits in one number. If a
  plane (or student) is already busy in a slot, a second flight there is **rejected**. One plane cannot
  fly two flights at once.
- Instructors sign (one by one or in a batch). The oracle writes results. Students can dispute.
  Anyone can close dead flights to free their time slots.
- Keeps **running totals** of each student's hours, so licence checks are instant.

### LicenceManager: licences and other countries

- `eligibility` compares the totals with a country's rules and tells you the first thing missing.
- `issueLicence` works **only** if eligibility says yes, even for the regulator.
- If an instructor is later caught cheating and **revoked**, every pilot they signed for becomes
  **"Under review"** until the authority re-checks them.
- A pilot asks another country for **validation**. That country can approve only if the logbook meets
  **its** rules. If the home country later suspends the licence, the foreign approval automatically
  shows **"Home licence inactive"**.

## 10. The oracle, explained simply

- It **listens** for signed flights on the blockchain.
- It asks OpenSky for that aircraft's flights from 2 hours before take-off to 2 hours after landing.
- **Match** if take-off and landing are each within **30 minutes** and the airports agree. OpenSky
  sometimes doesn't know the airport: that is not counted as a mismatch.
- If a plane **has ADS-B** but OpenSky saw **nothing** → **Mismatch** (a ghost flight).
- If a plane **has no ADS-B** → **No data** → counts as "Attested" (instructor's word only). The
  60% rule limits how many such hours a pilot can use.
- **What if OpenSky is down?** The oracle tries again later. If it stays down for 14 days, the student can
  fall back to "Attested", so nobody is stuck.
- **Demo mode ("fixture"):** reads a saved OpenSky answer from a file, so the demo works without the
  internet. **Live mode** calls the real API (needs a free OpenSky account).

## 11. The website, explained simply

| Page | Who sees it | What you can do |
|---|---|---|
| **Overview** | Everyone | Big numbers (flights, aircraft, schools, authorities), each country's rules, contract addresses |
| **My logbook** | Students | Progress bars to the licence, form to log a flight, list of flights with status and evidence, licence and "Request validation" |
| **Sign flights** | Instructors | Queue of flights to sign (with a 7-day countdown), sign one or many at once, students' progress |
| **My school** | School admins | Register students and aircraft, ground an aircraft |
| **Authority** | Authority admins | Disputes, licences (issue, suspend, revoke, clear review), validation requests, schools, instructors, rules |
| **Verify a pilot** | Everyone, **no wallet** | Licence status, hours, % proven by ADS-B, recognition by each country, **Check evidence** button. Share link: `?pilot=0x…` |

**Tabs appear only for your roles.** The website asks the contracts which roles your wallet has.

**Transaction panel** (bottom right): every action shows *Confirm in MetaMask → Pending → Confirmed
(block number, gas used)* or *Failed* with a clear reason, like "This aircraft is already booked for an
overlapping time".

## 12. Security, explained simply

| Attack (what a cheater tries) | What stops it |
|---|---|
| **Ghost flight:** student and instructor invent a flight | The oracle finds no ADS-B track → Mismatch → not counted. The oracle is not even allowed to say "no data" for a plane with ADS-B. |
| **Double claim:** two students claim the same plane at the same time | Time slots: the second claim is rejected |
| **Corrupt instructor:** caught after signing many flights | Revoke them → all their pilots go "Under review" automatically |
| **Fake oracle:** someone pretends to be the oracle | Only the wallet with the oracle role can write results |
| **Corrupt regulator:** gives a licence without hours, or lowers the rules | The contract refuses; the rules can't go below 40 h |
| **Overreach:** country B tries to act on country A's pilots | Every action checks which country you run |
| **Endless loop attack:** make licence checks too expensive to run | Maximum 10 instructors per student |
| **Blocking:** fake claims block a real flight's time slot forever | Anyone can close dead claims and free the slot |
| **Emergency:** a bug or a stolen key | One pause switch stops the whole system |

**Reentrancy?** That attack works when a contract sends money and the receiver calls back in. Our
contracts **never hold or send money**, so there is nothing to steal that way. That is why we did not
need a reentrancy guard. Say exactly this if asked.

## 13. Gas, explained simply

Every transaction costs gas, so we made the contracts cheap. To **prove** it, we wrote a naive version
(`BaselineFlightLog`) that follows the same rules the "obvious" way, ran **the same flights** through both
versions, and measured the real gas.

| Operation | Naive | Ours | Saving |
|---|---|---|---|
| Log a 2-hour flight | 834,618 | 151,401 | −81.9% |
| Log a 10-hour flight | 3,032,932 | 150,598 | −95.0% |
| Sign a flight | 84,127 | 66,695 | −20.7% |
| Oracle result | 153,702 | 83,242 | −45.8% |
| Issue licence after 40 flights | 509,100 | 87,999 | −82.7% |
| Sign 5 flights: one by one vs batch | 387,538 | 128,206 | −66.9% |

**How we saved gas (in plain words):**
1. **Packing:** small numbers share one storage box instead of each using a whole box.
2. **Running totals:** add hours as you go, instead of counting every flight again later.
3. **Bitmap time slots:** a whole day's 144 slots fit in **one** number instead of 144 boxes.
4. **Batch signing:** sign many flights in one transaction.
5. **Short data:** airports stored as 4 bytes; the evidence link is only in the event log.
6. **Lazy status:** work out a licence's status when someone reads it, instead of updating many records.
7. **Custom errors:** cheaper than long error text.

**Honest trade-off:** our contract costs 15.8% **more to deploy**, because it has more features
(disputes, timeouts, batch signing). You pay that **once**; the savings happen on **every** flight.

## 14. Tests, explained simply

| Group | How many | Examples |
|---|---|---|
| AuthorityRegistry | 13 | voting needs a majority; exactly 40 h is allowed, 1 minute less is refused |
| TrainingRegistry | 11 | country B can't touch country A's school; one wallet one role |
| FlightLog | 23 | 720 minutes OK, 721 refused; logged exactly 3 days later OK, 1 second more refused; midnight-crossing flights |
| LicenceManager | 11 | same logbook passes A but not B; exactly 60% ADS-B passes, 1 minute less fails |
| Attack scenarios | 8 | the attacks in Section 12 |
| Oracle | 14 | matching rules, 30-minute boundary, evidence fingerprints |
| **Total** | **80** | all passing |

**Kinds of tests** (the rubric asks for all three): **normal** (things work), **boundary** (exactly at
the limit), **failure** (cheaters and mistakes are refused).

**Time travel:** Hardhat lets tests move the blockchain clock forward, so we can test "7 days later"
without waiting 7 days.

## 15. How to run everything (from zero)

### What you need once

1. **Node.js 20 or newer** (check with `node --version`).
2. **Git** (to download the project).
3. **MetaMask** browser extension, with a **separate test account**. Never use a wallet with real money.

### Get the project

```
git clone https://github.com/Hefty-I/Flight-LogBook.git
cd Flight-LogBook
```

### Install (once)

```
cd contracts ; npm install ; cd ..
cd oracle    ; npm install ; cd ..
cd frontend  ; npm install ; cd ..
```

### Run the automatic tests

```
cd contracts ; npx hardhat test        → 66 passing
cd oracle    ; npm test                → 14 passing
cd contracts ; npm run gas:compare     → gas table, writes docs/GAS_RESULTS.md
```

### Start the demo: 4 terminals

**Terminal 1: the local blockchain** (keep it running). The start date makes the demo flights "recent".

```
cd contracts
$env:DEMO_START_DATE="2026-11-20T12:00:00Z"; npx hardhat node
```

**Terminal 2: put the contracts on the chain and fill demo data**

```
cd contracts
npm run deploy:local
npm run seed:local
```

You should see "flight #1: Real training flight" and "flight #2: Ghost flight".

**Terminal 3: the oracle**

1. Copy `oracle/.env.example` to `oracle/.env`.
2. In Terminal 1's output, find **Account #1** and copy its **Private Key** into
   `ORACLE_PRIVATE_KEY=` (it is a public test key, local only).
3. Run:

```
cd oracle
npm run once
```

You should see **Flight #1 … MATCH** and **Flight #2 … MISMATCH**.

**Terminal 4: the website**

```
cd frontend
npm run dev
```

Open **http://localhost:5173**.

### Connect MetaMask to the local chain

1. Click **Connect MetaMask**, then **Switch to Local Hardhat** (the site adds the network: address
   `http://127.0.0.1:8545`, chain id `31337`).
2. **Import the demo accounts:** MetaMask → Add account → **Import account** → paste a private key from
   Terminal 1.

| Account # | Role in the demo | Address starts with |
|---|---|---|
| #2 | Authority A (FAA-style) | `0x3C44` |
| #3 | Authority B (EASA-style) | `0x90F7` |
| #5 | Flight school admin | `0x9965` |
| #6 | Instructor | `0x976E` |
| #8 | Student | `0x2361` |

3. To change role, switch account in MetaMask. The website changes its tabs by itself.

## 16. What to show in the demo (script)

Practise this once. It takes about 10–12 minutes. Say the **bold** sentences.

| Step | Do this | You should see | Say this |
|---|---|---|---|
| 1 | Open the site **without** connecting | Overview: big numbers, two authorities with different rules | **"Two countries with different rules. Everything here is read from the blockchain."** |
| 2 | Click **Verify a pilot**, choose the student | Licence, hours, 100% ADS-B verified | **"Anyone, like an airline, can check a pilot without a wallet."** |
| 3 | Press **Check evidence** on flight #1 | "✓ File matches the on-chain hash", what OpenSky saw | **"The oracle's evidence can't be changed: its fingerprint is on the blockchain."** |
| 4 | Connect MetaMask as the **student (#8)** → My logbook | Progress bars; flight #1 Verified, flight #2 Mismatch | **"Flight 2 was a ghost flight. The oracle caught it, so it doesn't count."** |
| 5 | Log a flight: date 2026-11-20, time **10:30** UTC, 60 min, EDFE → EDFE | ❌ "This aircraft is already booked for an overlapping time." (the ghost flight used this plane 10:00–11:00) | **"Security test: the same plane can't be in two flights at once."** |
| 6 | Change the time to **11:00** and log it again | ✅ Confirmed, with gas used | **"Now it's valid. The panel shows the block and the gas."** |
| 7 | Switch to the **instructor (#6)** → Sign flights → tick it → **Sign selected** | ✅ Confirmed; it moves to "Signed by you" | **"Instructors can sign many flights in one transaction to save gas."** |
| 8 | In Terminal 3 run `npm run once` again | The new flight → MISMATCH (no such flight in the recorded data) | **"The oracle checked real tracking data and found no such flight."** |
| 9 | Switch to the **student** → **Dispute** → type a reason | ✅ Confirmed; status Disputed | **"Maybe there was no receiver nearby, so the student can dispute."** |
| 10 | Switch to **Authority A (#2)** → Authority page | The dispute with the student's reason; **Reject** it | **"Only the student's own country can decide."** |
| 11 | In **Pilots and licences**, click **Issue licence** | ❌ "Not eligible: Total hours too low." | **"Not even the regulator can give a licence without the hours."** |
| 12 | In **Your licence rules**, set Total to 10 → Update | ❌ "Rules cannot be below the ICAO minimum of 40 hours." | **"The ICAO minimum is enforced in code."** |
| 13 | Switch to the **school admin (#5)** → register aircraft `3c6444` again | ❌ "This aircraft is already registered." | **"Each aircraft exists only once in the world."** |
| 14 | In a terminal: `npx hardhat test` | 66 passing, including 8 attack scenarios | **"These tests prove the security rules, including the boundaries."** |
| 15 | `npm run gas:compare` | The gas table | **"We measured our optimizations against a naive version."** |

**Licence + cross-border validation** need 40+ hours, which takes too long to log live. Show them with
`npx hardhat test test/LicenceManager.test.ts` and explain: *the same logbook passes A's 40-hour rules
but not B's 45-hour rules, and suspending the home licence automatically flags the foreign approval.*

## 17. Questions you may be asked (with answers)

| Question | Simple answer |
|---|---|
| Why blockchain and not a database? | Many parties who don't trust each other need one record nobody can secretly change, and rules that even the regulator can't skip. |
| What is stored off-chain and why? | Personal data, big files and the oracle's evidence files. Privacy and cost. Only hashes and statuses go on-chain. |
| How do you know a flight really happened? | The oracle compares it with real ADS-B tracking data from OpenSky. |
| What if the plane has no ADS-B? | It counts only as "Attested", and at least 60% of hours must be ADS-B verified. |
| What if OpenSky is wrong or down? | The student can dispute; the authority decides. If the oracle is silent for 14 days, the flight falls back to "Attested". |
| Can the oracle cheat? | Only one wallet has the oracle role, it can't say "no data" for ADS-B planes, and every result has an evidence fingerprint anyone can check. |
| Does ADS-B prove who flew? | No, only that the plane flew. The instructor's signature covers the person. This is a known limitation. |
| How do you stop two students claiming one plane? | 10-minute time slots stored in a bitmap. A busy slot is rejected. |
| Why inheritance? | To write the roles, pause and country checks once, and to stop everything with one switch. |
| Why OpenZeppelin? | It's expert-checked code for roles and pausing. We credited it, and all other logic is ours. |
| What about reentrancy? | Our contracts never hold or send ETH, and calls between them are read-only, so there's nothing to re-enter. |
| How did you save gas? | Packing, running totals, a bitmap for time slots, batch signing, short data, lazy status, custom errors. We measured up to 95% savings. |
| Why is deployment more expensive? | More features. It's paid once; savings happen on every flight. |
| What happens if an instructor is caught cheating? | The authority revokes them; all their pilots go "Under review" automatically until re-checked. |
| How does another country recognise a licence? | The pilot asks. That country can approve only if the logbook meets its own rules. |
| Who can add a new country? | Only a majority vote of the existing authorities, after the setup is sealed. |
| Where are the private keys? | Only in `.env` files, which are never committed. The demo uses Hardhat's public test accounts. |
| What would you improve? | Real OpenSky data in the demo, IPFS by default, several independent oracles, a public testnet deployment. |

**Each member must be able to explain their own files** (see the work split in the technical report).

## 18. Troubleshooting

| Problem | Fix |
|---|---|
| Website says "Cannot reach the blockchain" | Terminal 1 (`npx hardhat node`) is not running. Start it, then deploy and seed again. |
| Website says "No local deployment found" | Run `npm run deploy:local` and `npm run seed:local` in `contracts`. |
| Seed says "Skipping…" for the flights | Start the node with `$env:DEMO_START_DATE="2026-11-20T12:00:00Z"; npx hardhat node`. |
| MetaMask error with "nonce" after restarting the chain | MetaMask → Settings → Advanced → **Clear activity tab data**. |
| MetaMask is on the wrong network | Click **Switch to Local Hardhat** on the website. |
| Oracle says nothing new after a restart | Deploy again; the oracle notices the new deployment by itself. If not, delete `oracle/state`. |
| "Flights must be logged within 3 days of landing" | The chain clock is more than 3 days after the flight. Restart the chain with the demo date, or log a more recent flight. |
| Port 5173 already in use | Another website copy is running. Close it, or stop it with Ctrl+C. |
| `npm` prints "vulnerabilities" | These are in development tools, not in the contracts. **Do not** run `npm audit fix --force`. |
| Git prints "LF will be replaced by CRLF" | Harmless line-ending note. Ignore it. |

## 19. Honest limitations

- The demo uses a **synthetic** OpenSky recording (in the exact OpenSky format). The live OpenSky mode
  and the Pinata upload are written and tested with fake servers, but not run against the real services.
- ADS-B proves the **plane** flew, not **who** flew it.
- One oracle operator is a point of trust (future: several independent oracles).
- Real governments would need legal agreements and would probably use a private consortium blockchain.
- Flights are rounded to 10-minute slots.
- Not deployed to a public testnet.

## 20. Where to find everything

| What | Where |
|---|---|
| Code | https://github.com/Hefty-I/Flight-LogBook |
| Technical report | `docs/REPORT.md` and the Word report |
| Architecture (diagrams, data map, threat model) | `docs/ARCHITECTURE.md`, `docs/diagrams/` |
| Gas results | `docs/GAS_RESULTS.md` |
| Attack tests | `contracts/test/Attacks.test.ts` |
| This guide | `docs/EXPLANATION.md` |
