---
published: true
name: kai
description: local-first desktop assistant with on-device ai and governed tools.
logo: logo.png
thumbnail: thumb.webp
images: [shot-1.webp, shot-2.webp, shot-3.webp, shot-4.webp, shot-5.webp, shot-6.webp, shot-7.webp, shot-8.webp]
stack: [tauri, rust, react, typescript, llama.cpp, postgresql]
github: github.com/solomonadzape95/kai
website: https://kai.thesolenoid.space
date: 2026-08-02
status: in-progress
---
## problem

Most assistants depend on a cloud account and treat tool access as an invisible capability. Kai explores a different model: **local conversation and inference by default**, with networked models and connected services as explicit, optional boundaries.

## solution

Kai is a **local-first desktop assistant** built with Tauri and React. A **Rust-owned agent loop** drives local inference through `llama.cpp` and verifies real tool results before the interface claims success.

## decisions

- **Rust owns the agent loop** and checks actual tool results before the UI reports an action as done.
- Sensitive tool actions pass through **confirmation gates**; the model cannot act silently.
- Local chat, reminders, and preferences work without an account; hosted inference and connected services stay optional and visibly distinct.
- One automated CI release workflow produces **macOS, Windows, and Linux installers**.

## evidence

- Public cross-platform installers and versioned GitHub releases ship from the automated workflow.
- Separate desktop, web, Rust, and packaging verification suites run in CI, backed by architecture docs covering the model runtime, tool registry, and cloud boundary.

## limitations

Kai is an **early, unsigned build**: macOS and Windows packages lack production distribution certificates, automatic updates are not enabled, and connected services still need careful deployment and consent configuration.
