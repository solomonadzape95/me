---
published: true
name: word war z
description: real-time two-player word-territory game for web and android.
logo: logo.png
thumbnail: thumb.png
images: [shot-1.png, shot-2.png, shot-3.png, shot-4.png]
stack: [expo, react native, typescript, convex, reanimated, zustand, kotlin]
github: github.com/solomonadzape95/word-war-z-releases
website: https://wwz.thesolenoid.space
date: 2026-12-23
status: shipped
---
## problem

Word games usually hide balance and board generation behind a single-player loop, while real-time turn-based play adds clocks, reconnects, and fair openings. Word War Z is a **two-player word-territory battle**: every word claims tiles, reinforced tiles hold their owner, and the same rules power local battles, a 24-level campaign, a daily board, and online matches.

## solution

Word War Z is a **real-time two-player word-territory game** for web and Android, built on a pure TypeScript rules engine shared by bots, campaign, daily, and online play.

## decisions

- Nine board shapes are precomputed at 24 boards each (216 total), so Random and Daily deal only from unlocked shapes and each deal can be rotated or flipped by a symmetry of its shape.
- A **600-game bot simulation** showed an unconstrained first player won **83.7%** of matches; a **3-letter opener rule** cut that to **45.5%**, so the rule stayed.
- Online matches use optimistic word plays validated by the shared engine on the server, with matchmaking, invite links, rematches, and turn timers handled by scheduled **Convex** functions.
- Ten themed word packs are dealt on-device with shared letters, while the Daily board is seeded by date so every player gets the same board and can build streaks with shop-bought freezes.
- Android audio runs through a custom **Kotlin `SoundPool`** Expo module (`modules/game-sound`); web uses Web Audio and iOS keeps `expo-audio`.

## evidence

- The engine, move timeline, level-balance simulation, pack dealing (1,080 boards), and **28 `convex-test` tests** pass.
- Live web play is at [wwz.thesolenoid.space](https://wwz.thesolenoid.space), with direct [Android APK releases](https://github.com/solomonadzape95/word-war-z-releases/releases) on GitHub; the 600-game simulation and an Android performance pass document measured frame-time and UI-thread improvements from moving decorative loops to the native driver.

## limitations

iOS is **not yet on the App Store**, Android ships as direct APK releases rather than Google Play, and a worldwide online daily ladder is still planned—the current Daily ladder compares against Robo's seeded runs.
