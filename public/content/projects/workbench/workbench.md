---
published: true
name: workbench
description: a keyboard-driven go terminal workbench for batch local file pipelines, backed by one runner across tui, cli, http api, and an mcp server.
logo: logo.svg
thumbnail: thumb.png
images: [shot-1.png, shot-2.png]
stack: [go, tui, cli, mcp, http api, homebrew]
github: github.com/solomonadzape95/workbench
website: https://workbench.thesolenoid.space
date: 2026-11-17
status: shipped
---
## problem
Everyday file work—converting, compressing, resizing, transcribing, extracting text—usually means stitching together shell one-liners or uploading files to a web tool. Workbench turns those chores into reusable local pipelines without giving up the terminal or forcing a cloud account.

## my role
I designed and built the Go application end to end: the TUI, the shared execution runner, 65 operations, the CLI, local HTTP API, MCP server, pipeline storage, engine detection, Homebrew tap, and curl installer.

## decisions
- One execution runner drives all four surfaces (TUI, `wb run`, local HTTP API, and MCP server) so engine limits, cancellation, progress, and atomic output handling behave the same everywhere.
- Operations are batch-native: point a job at a glob or directory and it runs in parallel, and chains can be saved as TOML pipelines and re-run later.
- Optional engines such as `ffmpeg`, `yt-dlp`, `whisper.cpp`, `pandoc`, `rembg`, and LibreOffice are probed only when an operation needs them, keeping the core binary usable with no extra installs.
- Folder watching (`wb watch`) waits for a settle window after the last write, batches changed files into one job, and skips hidden files and its own output directory.
- Failed or cancelled jobs leave no partial output behind, and `wb run` exits non-zero on job failure so it is safe in scripts and CI.

## evidence
- Workbench is shipped as v0.1.2 with 65 operations across image, audio, video, document, and file workflows.
- It installs via the Homebrew tap (`solomonadzape95/tap/workbench`) or a curl installer on macOS and Linux, with release archives published on GitHub.
- The TUI, CLI, HTTP API, and MCP server share the same operations and limits, and the website documents the agent API and product spec.

## limitations
Workbench targets macOS and Linux; Windows is not an official release target. Many operations depend on external engines that must be installed separately, and AI features require a local OpenCode service.
