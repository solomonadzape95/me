---
published: false
name: tiles
description: printable, ed25519-signed qr microfiche that turns documents into self-verifying optical artefacts readable offline with zero servers.
logo: logo.svg
thumbnail: thumb.jpg
images: [shot-1.png, shot-2.png, shot-3.png]
stack: [next.js, typescript, ed25519, zxing-wasm, pwa, vitest]
github: github.com/solomonadzape95/tiles
website: https://tiles-bice-zeta.vercel.app
date: 2026-12-04
status: shipped
---
## problem
Links rot, drives fail, and cloud portals disappear during blackouts. Tiles brings back microfiche without the reader: a document is encoded into a printable sheet of QR tiles, signed by its issuer, and verified entirely on a phone in airplane mode.

## my role
I designed and built the full application: the binary codec and `.fiche` container, Ed25519 signing and trust states, the sanitized reader with four renderers, the authoring studio, the offline PWA shell, the demo artefact generator, and the property-based test suite.

## decisions
- Payload v2 (`issuerPubKey || Ed25519 signature || Deflate payload`) is chunked with 6-byte headers and CRC16, then RFC 9285 Base45-encoded so frames can be reassembled in any order.
- Incomplete scans are reported as `incomplete` rather than a tamper warning, while a failed signature shows `INTEGRITY FAILURE` and refuses to mount any content.
- Untrusted Markdown and SVG are sanitized with DOMPurify profiles, archive paths are validated, and downloads use Blobs instead of filesystem paths.
- The reader is a statically exported offline PWA: Serwist precaches the shell, `/reader`, `/studio`, fonts, demo cards, and a local `zxing-wasm` build, with no API routes, cloud database, analytics, or remote fonts.
- Codec behaviour is tested with Vitest and `fast-check` property tests for round-trip, order independence, tamper sensitivity, duplicate idempotence, incomplete safety, and issuer-key tampering.

## evidence
- The test suite covers 152 unit, integration, demo, and property-based checks, and the static export builds cleanly.
- Five generated demo artefacts—including an indie zine, medical dossier, field manual, tampered dossier, and archive—ship as A6 PNG, print PDF, and `.fiche` files; every PNG is verified to decode with `zxing-wasm` before writing.
- The live app is deployed at tiles-bice-zeta.vercel.app, and the demo video script asserts the landing hero, studio encode, reader verification, and multi-card exports.

## limitations
The MVP stores the local signing keypair as a JWK in `localStorage` instead of a non-extractable IndexedDB `CryptoKey`. Print calibration for A4 downscaling is still being hardened, and the demo keypair is public and development-only.
