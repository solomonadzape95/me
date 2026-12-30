---
published: true
name: owambe
description: event ticketing, aso-ebi packages, and qr check-in for nacos unn '26.
logo: logo.png
thumbnail: thumb.png
images: [shot-1.png, shot-2.png, shot-3.png]
stack: [next.js, react, typescript, tailwind, supabase, paystack, qrcode]
website: https://nacosowambe.vercel.app
date: 2026-09-21
status: shipped
---
## problem

Running a final-year class celebration over WhatsApp threads and spreadsheets turns ticket sales, aso-ebi package orders, payment confirmation, and door check-in into manual chaos.

## solution

Owambe is a dedicated **event commerce and operations app** for the NACOS UNN Class of 2026. Guests buy tiered tickets and fabric packages online, receive **downloadable QR-coded passes and order slips**, and staff run **live door check-in and admin verification** from one dashboard.

## decisions

- **Dual payment rails:** Supports both automated Paystack checkout (with webhook verification) and manual bank-transfer receipts reconciled through a protected admin console.
- **Exportable passes:** Tickets and confirmed order slips render client-side to shareable PNG cards with `html-to-image` and embedded QR codes (`qrcode`), plus bulk ZIP export (`jszip`) for organizers.
- **Dedicated check-in portal:** Separate role-scoped `/check-in` and `/admin` sessions let door volunteers scan QR codes in-browser via `@zxing/browser` without exposing payment controls.
- **Built-in class voting:** Includes an event voting route backed by Supabase alongside order tracking and revenue summaries.

## evidence

- Live at [nacosowambe.vercel.app](https://nacosowambe.vercel.app), built for the September 2026 NACOS UNN graduating class celebration.
- Covers full-stack flows end to end: public landing, ticket and package checkout, Paystack verification webhook, admin payment confirmation, QR pass generation, and mobile door check-in.

## limitations

Built as a single-event app for one graduating class rather than a multi-tenant ticketing SaaS, and the source repository remains private.
