# LAMAA | لمعة

Customer-facing Phase 1 prototype for Jeddah. Arabic RTL and English LTR. No admin, dispatch, payment or backend.

## Run
Requires Node.js 20+. No dependencies.
```sh
npm start
npm test
```
Open http://localhost:4173. For a static deployment use the root index.html and src/ assets; no build is required. No deployment is performed by this commit.

## Structure
- index.html — customer sections and accessible form
- src/config.mjs — editable sample rates, districts, hours and WhatsApp number
- src/booking.mjs — validation, pricing and message construction
- src/i18n.mjs — language strings
- src/app.mjs — UI state and events
- src/styles.css — mobile-first brand styling
- tests/booking.test.mjs — domain tests
- docs/PRODUCT.md — decisions, launch gates and manual QA

Demo prices, availability and time slots are not approved. No live WhatsApp destination is configured; copy the request instead. A request is not a confirmed booking. No real customer data in this public repository. No payment integrations.

## V2 development
See [V2 roadmap](docs/V2-ROADMAP.md). Service preferences and visit-package requests are demo-only; no purchased credits or real subscriptions.

## Sprint 02
Customer dashboard and hypothetical [owner scenario](owner-preview.html). See [scope and launch gates](docs/SPRINT-02.md).
