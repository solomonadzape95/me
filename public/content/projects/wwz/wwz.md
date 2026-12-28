---
published: true
name: word war z
description: a fast two-player word-territory battle for browser and android with real-time convex multiplayer, 24 campaign levels, daily seeded boards, and custom native audio.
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
Word games usually hide their board generation and their balance behind a single-player loop, and real-time turn-based play adds clocks, reconnects, and fair openings on top. Word War Z explores a two-player word-territory game where every word claims tiles, reinforced tiles hold their owner, and the same rules power local battles, a 24-level campaign, a daily board, and online matches.

## my role
I designed and built the game end to end: the pure TypeScript rules engine and bots, the Expo interface and animations, board and word-pack generation, the campaign and daily systems, the Convex multiplayer backend, and the Android and web release pipeline.

## decisions
- Nine board shapes are fixed and precomputed at 24 boards each (216 total), so Random and Daily only deal from unlocked shapes and each deal can be rotated or flipped by a symmetry of its shape.
- A 600-game bot-vs-bot simulation showed an unconstrained first player won 83.7% of matches; requiring a 3-letter opener brought the first-player win rate to 45.5%, so the rule stayed.
- Online matches use optimistic word plays validated by the shared engine on the server, with matchmaking, invite links, rematches, and turn timers handled by scheduled Convex functions.
- Ten themed word packs are dealt on-device with shared letters, while the Daily board is seeded by date so every player gets the same board and can build streaks with shop-bought freezes.
- Android audio runs through a custom Kotlin Expo module (`modules/game-sound`) wrapping `SoundPool`; web uses Web Audio and iOS keeps `expo-audio`.

## evidence
- The engine, move timeline, level-balance simulation (every star reachable with normal and hard bots), pack dealing (1,080 boards), and 28 online tests using `convex-test` pass.
- Live web play is available at wwz.thesolenoid.space, and public Android APK releases are published on GitHub.
- The 600-game simulation and an Android performance pass are documented with measured results, including frame-time and UI-thread improvements from moving decorative loops to the native driver.

## limitations
The iOS App Store build is not yet published, and Android is distributed as direct APK releases rather than through Google Play. A worldwide online daily ladder is still planned; the current Daily ladder compares against Robo's seeded runs.
