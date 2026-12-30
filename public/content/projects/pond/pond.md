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
## What if saving the web didn't mean handing your reading history to another cloud?
Pond starts in your browser with no account required. Save pages in one click, search them locally by meaning, and turn on end-to-end encrypted sync only when you want another device.

## Why local-first?
Bookmarks shouldn't vanish when a service shuts down. Drops live in IndexedDB first; sync is opt-in, and every record leaves your device encrypted with a random 256-bit key.

## How does sync stay blind?
Your pond key is wrapped by a WebAuthn passkey PRF or a one-time recovery code. The SQLite server stores only ciphertext and a sequence cursor — never plaintext or keys.

## How do you find anything later?
MiniSearch handles instant title and tag recall, paired with optional in-browser MiniLM embeddings and reciprocal rank fusion to connect drops by meaning.

## What's shipped today?
The Next.js web app is live at pond.thesolenoid.space, the cross-browser WXT extension builds cleanly for Chrome and Firefox, and both clients share `@pinboard/core` with passing sync and encryption tests.

## What's still rough?
Store listings are packaged for submission but not public yet, Safari needs Apple's converter, and the SQLite sync server is built for single-person scale.
