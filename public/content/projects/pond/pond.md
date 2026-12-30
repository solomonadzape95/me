---
published: true
name: pond
description: local-first encrypted bookmark wall and browser extension.
logo: logo.svg
thumbnail: thumb.png
images: [shot-2.png, shot-3.png, shot-4.png]
stack: [next.js, typescript, wxt, chrome ext, indexeddb, sqlite, webauthn]
github: github.com/solomonadzape95/pond
website: https://pond.thesolenoid.space
date: 2026-12-28
status: shipped
---
## problem

Bookmark apps force a bad trade: lock your reading history in someone else's cloud, or trap it in one browser.

## solution

Pond keeps **drops local in IndexedDB** first with zero account required. Turn on sync and every record is **encrypted on-device with a 256-bit key** before touching the SQLite server.

## decisions

- **WebAuthn passkey PRF** or a one-time recovery code wraps the pond key; the SQLite server stores only ciphertext and a sequence cursor.
- A narrow-permission **WXT extension** ships with no `<all_urls>` access.
- Search is hybrid: **MiniSearch** for instant title and tag recall, plus optional **in-browser MiniLM embeddings** fused with reciprocal rank fusion.
- **Deterministic drop IDs** and a sequence cursor keep sync safe under clock skew.

## evidence

- Live at [pond.thesolenoid.space](https://pond.thesolenoid.space), with the Chrome and Firefox extension packaged.
- Both clients share `@pinboard/core`, whose encryption and sync tests pass.

## limitations

Store listings are packaged but not yet live, Safari needs Apple's converter, and the SQLite sync server targets single-person scale.
