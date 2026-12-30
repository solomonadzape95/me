---
published: true
name: decode
description: hybrid-ai group-chat murder mystery with on-device interviews.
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

Murder-mystery games usually depend on a cloud model for every suspect reply, adding latency, cost, and a network dependency. Decode splits the work: suspect interviews run on-device through Firebase AI Logic, while voice notes and the final verdict use the cloud.

## solution

Decode is a **group-chat murder mystery** with **hybrid on-device + cloud routing** via the Chrome Prompt API and Firebase AI Logic. Suspect interviews run on-device with the full dossier, and the cloud fallback receives only a public-safe profile that omits culprit fields.

## decisions

- Suspect dialogue runs **on-device** with the full dossier; the **cloud fallback** gets a public-safe profile that omits culprit fields.
- Priya and Rosa are authored and **deterministic**, so witness beats never depend on a model.
- The verdict is a cloud call against a **sealed case truth sheet**; the case is hand-authored and shipped sealed for demo reliability.
- Every reply carries a per-message route stamp—`ON-DEVICE`, `CLOUD`, `SCRIPTED`, or `CACHED`—with measured latency, and **judge mode (`?judge=1`)** exposes the full route trace.

## evidence

- Live at [deadair-30303.web.app](https://deadair-30303.web.app), with judge mode at [?judge=1](https://deadair-30303.web.app/?judge=1).
- The hybrid path is visible in the product: header uplink lamp, per-message route stamps, signal log, and an offline queue.
- Typecheck and Vitest coverage verify routing, prompting, sanitization, and contact logic.

## limitations

The on-device path requires **Chrome 139+** with the Prompt API and a downloaded local model; the demo uses an App Check debug token, two cases remain sealed, and a cold offline first run without pre-baked audio falls back to a transcript.
