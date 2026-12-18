<div align="left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.svg" />
    <img src="assets/hero-dark.svg" alt="Ashish Singh (@AshishBytes) — Software Engineer: Backend systems, automation, and local-first tools" width="100%" />
  </picture>
</div>

<p align="left">
  <a href="https://ashishbytes.vercel.app"><img src="https://img.shields.io/badge/Portfolio-204ED6?style=flat-square&logo=vercel&logoColor=white" alt="Portfolio" /></a>
  <a href="#meld-ecosystem"><img src="https://img.shields.io/badge/Meld_Ecosystem-161B2E?style=flat-square" alt="Meld Ecosystem" /></a>
  &nbsp;·&nbsp;
  <a href="https://ashishlinks.vercel.app">Links</a> ·
  <a href="https://www.linkedin.com/in/ashishbytes/">LinkedIn</a> ·
  <a href="https://x.com/ashishbytes">X</a> ·
  <a href="mailto:official.ashishbytes@gmail.com">Email</a>
  &nbsp;·&nbsp;
  <img src="https://komarev.com/ghpvc/?username=AshishBytes&color=161B2E&style=flat-square&label=Views" alt="Profile views" align="absmiddle" />
</p>

---

## About Me

```rust
pub struct Engineer {
    pub name: &'static str,
    pub handle: &'static str,
    pub location: &'static str,
    pub focus: [&'static str; 3],
    pub stack: [&'static str; 4],
}

pub const ASHISH: Engineer = Engineer {
    name: "Ashish Singh",
    handle: "@AshishBytes",
    location: "India (UTC+5:30)",
    focus: ["Backend systems", "Automation", "Local-first tools"],
    stack: ["Rust", "Kotlin", "Python", "TypeScript"],
};
```

I build backend systems, automation pipelines, and local-first applications. Recently I've been focused on [**Meld**](https://ashishbytes.github.io/Meld/) — cross-device file and clipboard sharing in Rust and Kotlin ([MeldHop](https://github.com/AshishBytes/MeldHop)), and reproducible short-form video tooling in Python and TypeScript ([MeldCut](https://github.com/AshishBytes/MeldCut)). I studied Computer Science & Engineering (B.Tech., 2022–2026) at Amity University Madhya Pradesh.

---

## Highlights

- `2025` · **[HackIITK Blockchain Hackathon](https://github.com/AshishBytes/Gasless-Forwarder)** — Grand Finale Top 54 (from 7,000+ registrations) and Blockchain Track Runner-Up
- `2025` · **Microsoft Certified: Azure Fundamentals (AZ-900)** — Microsoft Learn
- `2025` · **Google Cloud Digital Leader** — Google Cloud
- `2024` · **Google Kick Start Round B** — Global Rank 432 (top 0.8%)
- `2024` · **Research publications** — [IJETAE 2024](https://doi.org/10.46338/ijetae0224_04) and [Springer CCIS Vol. 2050](https://link.springer.com/chapter/10.1007/978-3-031-58953-9_6)
- `2023` · **Blue Prism Foundation Developer** — Blue Prism
- `2021–2023` · **[Reef Bot](https://github.com/AshishBytes/Reef-Bot)** — Historical reach of 585K+ users across 850+ servers (per portfolio records)

---

## Meld Ecosystem

<div align="left">
  <a href="https://ashishbytes.github.io/Meld/">
    <img src="https://raw.githubusercontent.com/AshishBytes/Meld/main/brand/mark.svg" alt="Meld brand mark" width="36" height="36" align="left" />
  </a>
  <strong><a href="https://ashishbytes.github.io/Meld/">Meld by AshishBytes</a></strong> — Independent, local-first software that runs without cloud accounts.<br />
  <a href="https://ashishbytes.github.io/Meld/">Website</a> · <a href="https://github.com/AshishBytes/Meld">Hub repo</a> · <a href="https://github.com/AshishBytes/Meld/blob/main/docs/guide.md">Developer guide</a> · <a href="https://github.com/AshishBytes/Meld/blob/main/docs/history.md">Roadmap</a>
</div>

<br />

<!-- meld:start -->

- [MeldHop](https://github.com/AshishBytes/MeldHop) — Send files, links and clipboard text between your phone and PC over local Wi-Fi or a hotspot. [Stable v0.3.0 · 2026-12-17](https://github.com/AshishBytes/MeldHop/releases/tag/v0.3.0)
- [MeldCut](https://github.com/AshishBytes/MeldCut) — Turn recordings into short videos. Trim clips, revise captions and render from a local editor or the command line. [Setup guide](https://github.com/AshishBytes/MeldCut#readme)

<!-- meld:end -->

### Platform & Architecture

- <img src="https://raw.githubusercontent.com/AshishBytes/MeldHop/main/assets/meldhop-256.png" alt="MeldHop logo" width="20" height="20" align="absmiddle" /> **[MeldHop](https://github.com/AshishBytes/MeldHop)** — `Rust` · `Kotlin` · `QUIC` · `rustls` · `SQLite` · `JNI`
  - **Availability:** Stable **[v0.3.0](https://github.com/AshishBytes/MeldHop/releases/tag/v0.3.0)** ([Downloads](https://ashishbytes.github.io/MeldHop/#downloads)) for Windows (x64, ARM64) and Android (ARM64, Android 7.0+)
  - **Architecture:** [Delivery & mTLS protocol](https://github.com/AshishBytes/MeldHop/blob/main/docs/protocol.md) — hash-verified transfers with storage receipts over local Wi-Fi or hotspot
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/AshishBytes/MeldCut/master/web/public/branding/symbol-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/AshishBytes/MeldCut/master/web/public/branding/symbol-light.svg" /><img src="https://raw.githubusercontent.com/AshishBytes/MeldCut/master/web/public/branding/readme-logo.png" alt="MeldCut logo" width="20" height="20" align="absmiddle" /></picture> **[MeldCut](https://github.com/AshishBytes/MeldCut)** — `Python 3.11+` · `FastAPI` · `React` · `TypeScript` · `Remotion` · `FFmpeg`
  - **Availability:** Source setup on Windows (`v0.1.0`, CLI and local React/FastAPI studio; no binary release yet)
  - **Architecture:** [Reproducible workflow](https://github.com/AshishBytes/MeldCut/blob/master/docs/WORKFLOW.md) — schema-validated project manifests tying scripts, narration, clips, and captions with checksums

---

## Featured Projects

- **[MeldHop](https://github.com/AshishBytes/MeldHop)** — Local-first Android and Windows file, link, and clipboard relay over Wi-Fi or hotspot
  - **Stack:** `Rust` · `Kotlin` · `QUIC` · `rustls` · `SQLite` · `JNI` · **Site:** [ashishbytes.github.io/MeldHop](https://ashishbytes.github.io/MeldHop/)
  - **Challenge:** Bridging a Kotlin Android client and Windows desktop app through a shared Rust core with mutual TLS and hash-verified delivery receipts without internet access.
- **[MeldCut](https://github.com/AshishBytes/MeldCut)** — CLI and local web studio for clipping, captioning, and short-form video rendering
  - **Stack:** `Python` · `FastAPI` · `React` · `TypeScript` · `Remotion` · `FFmpeg`
  - **Challenge:** Keeping narration, timeline cuts, and captions synchronized via checksum-tracked manifests across both CLI and browser workflows.
- **[Portfolio](https://github.com/AshishBytes/portfolio)** — Personal engineering portfolio and links hub monorepo with prerendered routes and case studies
  - **Stack:** `TypeScript` · `React` · `Next.js` · `Vite` · `Tailwind CSS` · **Live:** [ashishbytes.vercel.app](https://ashishbytes.vercel.app)
  - **Challenge:** Sharing typed identity and project schemas across two apps while maintaining static prerendering and E2E verification.
- **[Reef Bot](https://github.com/AshishBytes/Reef-Bot)** — Discord bot for moderation, giveaways, games, and member leveling (2021–2023; historical reach of 585K+ users across 850+ servers per portfolio records)
  - **Stack:** `JavaScript` · `Node.js` · `Discord.js` · `MongoDB`
  - **Challenge:** Structuring modular message/slash-command handlers and cached MongoDB lookups under Discord rate-limit and verification constraints.
- **[TripLedger](https://github.com/AshishBytes/trip-expense-tracker)** — Full-stack group trip expense tracker with flexible splits and balance settlement
  - **Stack:** `TypeScript` · `React` · `Vite` · `Tailwind CSS` · `Appwrite` · `TanStack Query`
  - **Challenge:** Computing net group balances and minimizing settlement transactions while keeping activity feeds cached and synchronized.
- **[DocQA Tutor](https://github.com/AshishBytes/AI_Tutor)** — Offline academic tutor and PDF document QA system trained from scratch on consumer GPU hardware (RTX 3050)
  - **Stack:** `Python` · `PyTorch` · `HuggingFace Transformers` · `T5 / GPT-2` · `Streamlit`
  - **Challenge:** Normalizing four QA/summarization datasets and training with FP16 mixed precision and gradient checkpointing within 4–6 GB VRAM.
- **[Gasless Forwarder (HackIITK)](https://github.com/AshishBytes/Gasless-Forwarder)** — EIP-712 meta-transaction forwarder and off-chain relayer built for the HackIITK 2025 Web3 Security track
  - **Stack:** `Solidity` · `Hardhat` · `Ethers.js` · `OpenZeppelin` · `Node.js`
  - **Challenge:** Preventing replay and reentrancy attacks in gas-free ERC-20/ERC-721 transfers using incrementing nonces and signature verification.
- **[TravelQuest](https://github.com/AshishBytes/TravelQuest)** — Multi-page travel planner combining destination guides, trip planning, and itinerary views
  - **Stack:** `HTML5` · `CSS3` · `JavaScript` · `Node.js` · `Express` · **Live:** [ashishbytes.github.io/TravelQuest](https://ashishbytes.github.io/TravelQuest/)
  - **Challenge:** Coordinating multi-page client flows and itinerary state across static and backend-driven views.
- **[Student Result Management System](https://github.com/AshishBytes/StudentResultManagementSystem)** — Web application for managing and publishing student results with admin and student portals
  - **Stack:** `Java` · `JSP` · `MySQL` · `Apache Tomcat` · `HTML/CSS`
  - **Challenge:** Separating authenticated administrative result entry from read-only student lookups over JDBC/MySQL.

---

## Tech Stack

### Languages
<p align="left">
  <img src="https://img.shields.io/badge/Rust-161B2E?style=flat-square&logo=rust&logoColor=E6EDF3" alt="Rust" />
  <img src="https://img.shields.io/badge/Kotlin-161B2E?style=flat-square&logo=kotlin&logoColor=E6EDF3" alt="Kotlin" />
  <img src="https://img.shields.io/badge/Python-161B2E?style=flat-square&logo=python&logoColor=E6EDF3" alt="Python" />
  <img src="https://img.shields.io/badge/TypeScript-161B2E?style=flat-square&logo=typescript&logoColor=E6EDF3" alt="TypeScript" />
  <img src="https://img.shields.io/badge/JavaScript-161B2E?style=flat-square&logo=javascript&logoColor=E6EDF3" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Java-161B2E?style=flat-square&logo=openjdk&logoColor=E6EDF3" alt="Java" />
  <img src="https://img.shields.io/badge/C-161B2E?style=flat-square&logo=c&logoColor=E6EDF3" alt="C" />
  <img src="https://img.shields.io/badge/C%2B%2B-161B2E?style=flat-square&logo=cplusplus&logoColor=E6EDF3" alt="C++" />
  <img src="https://img.shields.io/badge/Solidity-161B2E?style=flat-square&logo=solidity&logoColor=E6EDF3" alt="Solidity" />
</p>

### Backend & APIs
<p align="left">
  <img src="https://img.shields.io/badge/FastAPI-161B2E?style=flat-square&logo=fastapi&logoColor=E6EDF3" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Node.js-161B2E?style=flat-square&logo=nodedotjs&logoColor=E6EDF3" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-161B2E?style=flat-square&logo=express&logoColor=E6EDF3" alt="Express.js" />
  <img src="https://img.shields.io/badge/Discord.js-161B2E?style=flat-square&logo=discord&logoColor=E6EDF3" alt="Discord.js" />
  <img src="https://img.shields.io/badge/Hardhat-161B2E?style=flat-square&logo=ethereum&logoColor=E6EDF3" alt="Hardhat" />
</p>

### Frontend
<p align="left">
  <img src="https://img.shields.io/badge/React-161B2E?style=flat-square&logo=react&logoColor=E6EDF3" alt="React" />
  <img src="https://img.shields.io/badge/Next.js-161B2E?style=flat-square&logo=nextdotjs&logoColor=E6EDF3" alt="Next.js" />
  <img src="https://img.shields.io/badge/Vite-161B2E?style=flat-square&logo=vite&logoColor=E6EDF3" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-161B2E?style=flat-square&logo=tailwindcss&logoColor=E6EDF3" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/HTML5-161B2E?style=flat-square&logo=html5&logoColor=E6EDF3" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-161B2E?style=flat-square&logo=css3&logoColor=E6EDF3" alt="CSS3" />
  <img src="https://img.shields.io/badge/Streamlit-161B2E?style=flat-square&logo=streamlit&logoColor=E6EDF3" alt="Streamlit" />
</p>

### Desktop & Mobile
<p align="left">
  <img src="https://img.shields.io/badge/Android-161B2E?style=flat-square&logo=android&logoColor=E6EDF3" alt="Android" />
  <img src="https://img.shields.io/badge/Windows-161B2E?style=flat-square&logo=windows&logoColor=E6EDF3" alt="Windows" />
  <img src="https://img.shields.io/badge/Flutter-161B2E?style=flat-square&logo=flutter&logoColor=E6EDF3" alt="Flutter" />
  <img src="https://img.shields.io/badge/Remotion-161B2E?style=flat-square&logo=remotion&logoColor=E6EDF3" alt="Remotion" />
</p>

### Databases
<p align="left">
  <img src="https://img.shields.io/badge/PostgreSQL-161B2E?style=flat-square&logo=postgresql&logoColor=E6EDF3" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/MongoDB-161B2E?style=flat-square&logo=mongodb&logoColor=E6EDF3" alt="MongoDB" />
  <img src="https://img.shields.io/badge/SQLite-161B2E?style=flat-square&logo=sqlite&logoColor=E6EDF3" alt="SQLite" />
  <img src="https://img.shields.io/badge/MySQL-161B2E?style=flat-square&logo=mysql&logoColor=E6EDF3" alt="MySQL" />
  <img src="https://img.shields.io/badge/Appwrite-161B2E?style=flat-square&logo=appwrite&logoColor=E6EDF3" alt="Appwrite" />
</p>

### Cloud & DevOps
<p align="left">
  <img src="https://img.shields.io/badge/Azure-161B2E?style=flat-square&logo=microsoftazure&logoColor=E6EDF3" alt="Azure" />
  <img src="https://img.shields.io/badge/Google_Cloud-161B2E?style=flat-square&logo=googlecloud&logoColor=E6EDF3" alt="Google Cloud" />
  <img src="https://img.shields.io/badge/Docker-161B2E?style=flat-square&logo=docker&logoColor=E6EDF3" alt="Docker" />
  <img src="https://img.shields.io/badge/Terraform-161B2E?style=flat-square&logo=terraform&logoColor=E6EDF3" alt="Terraform" />
  <img src="https://img.shields.io/badge/GitHub_Actions-161B2E?style=flat-square&logo=githubactions&logoColor=E6EDF3" alt="GitHub Actions" />
</p>

### AI, Media & Automation
<p align="left">
  <img src="https://img.shields.io/badge/PyTorch-161B2E?style=flat-square&logo=pytorch&logoColor=E6EDF3" alt="PyTorch" />
  <img src="https://img.shields.io/badge/TensorFlow-161B2E?style=flat-square&logo=tensorflow&logoColor=E6EDF3" alt="TensorFlow" />
  <img src="https://img.shields.io/badge/HuggingFace-161B2E?style=flat-square&logo=huggingface&logoColor=E6EDF3" alt="HuggingFace" />
  <img src="https://img.shields.io/badge/FFmpeg-161B2E?style=flat-square&logo=ffmpeg&logoColor=E6EDF3" alt="FFmpeg" />
  <img src="https://img.shields.io/badge/Playwright-161B2E?style=flat-square&logo=playwright&logoColor=E6EDF3" alt="Playwright" />
</p>

---

## GitHub Analytics

<div align="left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stats-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/stats-light.svg" />
    <img src="assets/stats-dark.svg" alt="AshishBytes GitHub overview and top languages" width="100%" />
  </picture>

  <br /><br />

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/activity-graph-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/activity-graph-light.svg" />
    <img src="assets/activity-graph-dark.svg" alt="AshishBytes 31-day GitHub contribution activity" width="100%" />
  </picture>

  <br /><br />

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/snake-light.svg" />
    <img src="assets/snake-dark.svg" alt="AshishBytes GitHub contribution grid" width="100%" />
  </picture>
</div>

---

## Contact

[Portfolio](https://ashishbytes.vercel.app) · [Links](https://ashishlinks.vercel.app) · [GitHub](https://github.com/AshishBytes) · [LinkedIn](https://www.linkedin.com/in/ashishbytes/) · [X](https://x.com/ashishbytes) · [official.ashishbytes@gmail.com](mailto:official.ashishbytes@gmail.com)

---

Ashish Singh · `@AshishBytes` · India (UTC+5:30)
