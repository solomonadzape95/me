---
published: true
name: workbench
description: go terminal workbench for batch local file pipelines and mcp.
logo: logo.svg
thumbnail: thumb.png
images: [shot-2.png]
stack: [go, tui, cli, mcp, http api, homebrew]
github: github.com/solomonadzape95/workbench
website: https://workbench.thesolenoid.space
date: 2026-11-17
status: shipped
---
## problem

Everyday file work—converting, compressing, resizing, transcribing, extracting text—means stitching shell one-liners together or uploading files to a web tool. Workbench turns those chores into **reusable local pipelines** without leaving the terminal or creating a cloud account.

## solution

Workbench is a Go terminal workbench with **65 operations** across image, audio, video, document, and file workflows. One **shared execution runner** drives the TUI, `wb run`, local HTTP API, and MCP server.

## decisions

- A single Go runner powers all four surfaces—TUI, CLI, HTTP API, and MCP—so engine limits, cancellation, progress, and **atomic output** behave identically everywhere.
- Operations are batch-native: point a job at a glob or directory to run in parallel, and save chains as TOML pipelines for later.
- Optional engines such as `ffmpeg`, `yt-dlp`, `whisper.cpp`, `pandoc`, `rembg`, and LibreOffice are **probed lazily** only when an operation needs them.
- `wb watch` waits for a settle window, batches changed files into one job, and skips hidden files and its own output directory; failed or cancelled jobs leave no partial output, and `wb run` exits non-zero so it is safe in scripts and CI.

## evidence

- Shipped as v0.1.2 with 65 operations, installable via the Homebrew tap [solomonadzape95/tap/workbench](https://github.com/solomonadzape95/homebrew-tap) or a curl installer, with release archives on [GitHub](https://github.com/solomonadzape95/workbench/releases).
- The TUI, CLI, HTTP API, and MCP server share the same operations and limits; the website documents the agent API and product spec.

## limitations

Workbench targets **macOS and Linux** only. Many operations depend on separately installed external engines, and AI features require a local [OpenCode](https://opencode.ai) service.
