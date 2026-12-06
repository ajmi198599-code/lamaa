# LAMAA | لمعة

Customer-facing Phase 1 prototype for Jeddah. Arabic RTL and English. No admin, dispatch, payment or backend.

Run `npm start` with Node.js 20+ and open http://localhost:4173. Run `npm test` for booking-domain tests. Static deployment: publish the repository root (no build required); only public assets should be hosted in production.

See `src/config.mjs` for editable demo packages, hours, service areas and WhatsApp configuration. Prices, time slots and availability are illustrative, not approved. No live WhatsApp destination is configured by default; copy the request instead. A request is not a confirmed booking. Do not enter real customer data in a public repository.

See `docs/PRODUCT.md` for launch gates, decisions and manual QA.
