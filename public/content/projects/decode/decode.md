---
published: true
name: decode
description: a hybrid-AI murder mystery told in a group chat, with on-device interviews, cloud voice notes, and a verdict against the sealed case.
logo: logo.svg
thumbnail: thumb.webp
images: [shot-1.webp, shot-2.webp, shot-3.webp, shot-4.webp]
stack: [react, typescript, vite, firebase, gemini, indexeddb, css]
github: github.com/solomonadzape95/decode
website: https://deadair-30303.web.app
date: 2026-11-28
status: shipped
---
## problem
Murder-mystery games usually depend on a cloud model for every suspect reply, which adds latency, cost, and a network dependency. Decode splits the work: suspect interviews run on-device through Firebase AI Logic, while voice notes and the final verdict use the cloud.

## my role
I built the product end to end: the React and TypeScript interface, deterministic room director and intent graph, case data, on-device and cloud routing, evidence board, voice-note pipeline, IndexedDB persistence, and judge-mode trace.

## decisions
- Suspect dialogue runs on-device with the full dossier; the cloud fallback gets a public-safe profile that omits the culprit fields.
- Priya and Rosa are authored and deterministic, so witness beats never depend on a model.
- The verdict is a cloud call against the sealed truth sheet. The case itself is hand-authored and shipped as a sealed file for demo reliability.
- Every reply is stamped ON-DEVICE, CLOUD, SCRIPTED, or CACHED with measured latency, and judge mode exposes the route trace.

## evidence
- Live at deadair-30303.web.app, with judge mode at `?judge=1`.
- The hybrid path is visible in the product: header uplink lamp, per-message route stamps, signal log, and an offline queue.
- Typecheck and Vitest coverage cover routing, prompting, sanitization, and contact logic.

## limitations
The on-device path needs Chrome 139+ with the Prompt API and a downloaded model. The demo uses an App Check debug token, two cases remain sealed, and a cold offline first run without pre-baked audio falls back to a transcript.
