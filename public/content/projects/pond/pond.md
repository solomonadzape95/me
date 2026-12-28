---
published: true
name: pond
description: a local-first, end-to-end encrypted bookmark wall and browser extension with passkey-wrapped sync and in-browser semantic search.
logo: logo.svg
thumbnail: thumb.png
images: [shot-1.png, shot-2.png, shot-3.png, shot-4.png]
stack: [next.js, typescript, wxt, chrome ext, indexeddb, sqlite, webauthn]
website: https://pond.thesolenoid.space
date: 2026-12-28
status: shipped
---
## problem
Bookmark tools either lock your saved pages in a cloud account or leave them scattered in a single browser. Pond asks for neither: save a page from a browser extension, keep it locally by default, and opt into encrypted sync across devices without the server ever seeing plaintext.

## my role
I designed and built the monorepo end to end: the Next.js dashboard (`apps/web`), the WXT cross-browser extension (`apps/extension`), and the shared `@pinboard/core` package covering types, crypto, auto-tagging, embeddings, search, graph helpers, and sync.

## decisions
- Drops live first in IndexedDB with no account required; sync is an explicit choice, and only a local pond is created until the user connects one.
- When sync is enabled, drops are encrypted on-device with a random 256-bit DEK wrapped by a WebAuthn passkey PRF or a one-time recovery code; the server stores only ciphertext in SQLite via `better-sqlite3`.
- The extension reads the active page only after a user gesture and asks for narrow permissions, with no persistent content script and no `<all_urls>` access.
- Search combines MiniSearch for instant title/tag/note recall with optional in-browser MiniLM sentence embeddings, reciprocal rank fusion, and KeyBERT-style tags to surface related drops by meaning.
- Deterministic drop IDs from the pond and canonical URL let the same page converge across devices instead of duplicating, and a server sequence cursor keeps sync from skipping records under clock skew.

## evidence
- The production web app and extension builds pass typecheck and test suites, including the web sync and encryption flows and the extension smoke tests.
- The live dashboard is deployed at pond.thesolenoid.space, and Chrome Web Store and Firefox store assets are packaged for submission.
- The shared core keeps encryption, sync state, tagging, and search independent of either client, so the extension and dashboard stay in lockstep.

## limitations
The extension store listings are packaged for submission but are not yet publicly listed; Chromium and Firefox builds work today, while Safari still requires Apple's Web Extension Converter. The source repository is currently private. The sync server is designed for single-person scale, and auto-tagging starts heuristic until the optional local embedding model is enabled.
