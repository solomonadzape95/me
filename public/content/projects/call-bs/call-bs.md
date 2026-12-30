---
published: true
name: call bs
description: spot the ai-mutated detail in real headlines — solo or 1v1.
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

## solution

Call BS is a fast multiplayer game that asks players to **spot the AI-mutated detail in real headlines**. Plays run on a Next.js app with **server-authoritative scoring** and **AES-256-GCM sealed rounds**, so the client cannot derive points.

## decisions

- New 1v1 matches run **asynchronously**: each seat gets the same deck on its own clock, and settlement waits for both runs or a six-hour deadline.
- Rounds are sealed with **AES-256-GCM**; the client decrypts display payloads at reveal and truth keys only after the answer gate.
- Scores and round truth stay server-authoritative; the onchain program owns only escrow and the **95/5 payout**.
- **Free Survival** is the front door and needs no wallet; staking is an optional **async 1v1 Solana Anchor escrow** layer on devnet.

## evidence

- Live at [callbs.lol](https://callbs.lol), with the web app and sweeper running as separate Render services.
- A funded async staked match and a no-show forfeit both settled on Solana devnet through the deployed worker.
- **522 tests pass** across the stack: 109 shared, 393 web, 7 Rust, and 13 Anchor integration tests; the Next production build is clean.

## limitations

Call BS is a **hackathon-stage product**: staking is **devnet-only**, Android and dApp Store submissions are still open, and some wallet and Blink paths have only been tested in simulation.
