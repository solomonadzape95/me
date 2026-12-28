---
published: true
name: call bs
description: a live web game where players spot the AI-mutated detail in real headlines, play free survival, or stake a 1v1 duel on Solana.
logo: logo.png
thumbnail: thumb.webp
images: [shot-1.webp, shot-2.webp, shot-3.webp]
stack: [next.js, react, typescript, solana, anchor, supabase, postgresql]
github: github.com/solomonadzape95/call-bs
website: https://callbs.lol
date: 2026-11-29
status: shipped
---
## problem
AI-generated news makes it harder to tell a real headline from one with a fabricated number, name, date, or cause. Call BS turns that into a fast game: read a sourced claim, tap the mutated span, then call REAL or BS before the clock expires.

## my role
I designed and built the product end to end: the Next.js and React interface, wallet auth and sessions, match lifecycle and server-authoritative scoring, sealed round delivery, the Anchor escrow program, the Supabase schema, sweeper, admin console, PWA, and Android client.

## decisions
- New 1v1 matches run asynchronously: each seat gets the same deck on its own clock, and settlement waits for both runs or a six-hour deadline.
- Rounds are sealed with AES-256-GCM. The client decrypts display payloads at reveal and truth keys only after the answer gate, so the UI cannot derive points.
- Scores and round truth stay server-authoritative; the onchain program owns only escrow and the 95/5 payout.
- Free Survival is the front door and needs no wallet. Staking remains an optional devnet layer.

## evidence
- Live at callbs.lol, with the web app and sweeper running as separate Render services.
- A funded async staked match and a no-show forfeit both settled on Solana devnet through the deployed worker.
- 109 shared tests, 393 web tests, 7 Rust tests, and 13 Anchor integration tests pass; the Next production build is clean.

## limitations
Call BS is a hackathon-stage product. Staked play is devnet-only, the Android and dApp Store submission are still open, and some wallet and Blink paths have only been tested in simulation.
