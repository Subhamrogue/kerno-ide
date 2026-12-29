[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Subhamrogue/kerno-ide/blob/main/colab_java_backend.ipynb)
[![Live App](https://img.shields.io/badge/Live-kerno--ide.vercel.app-FB923C?style=for-the-badge)](https://kerno-ide.vercel.app)

# Kerno — Colab-Powered Java & Multi-Language IDE

A dark-mode online **Java 21** and multi-language IDE designed in Figma and powered by your own **Google Colab CPU** or **local PC**.

- **Live Website:** https://kerno-ide.vercel.app
- **1-Click Colab Notebook:** [Open `colab_java_backend.ipynb` in Google Colab](https://colab.research.google.com/github/Subhamrogue/kerno-ide/blob/main/colab_java_backend.ipynb)
- **Direct Download:** https://kerno-ide.vercel.app/colab_java_backend.ipynb
- **Figma Design File:** https://www.figma.com/design/H3xIdGSwJd2pUeE8HFM34S

## Features

- Monaco Editor with multi-tab & split view, Command Palette (`Ctrl+Shift+P`), Global Search (`Ctrl+Shift+F`), themes (Obsidian Dark, Dracula, Tokyo Night, Crisp Light), snapshots, `.zip` import/export, and shareable links.
- Connect to **Google Colab CPU** (OpenJDK 21, 6 GB+ heap, Maven JAR manager, live PTY terminal, Python, C, C++17, Node.js) via the ready-to-run notebook — now directly openable in 1 click or downloadable from the Connect modal.
- Auto-polling 30s session health monitor (CPU/RAM/ping) + 1-click Colab Keep-Alive console snippet.

## Project Files

```text
kerno-ide/
├── index.html                 # Main IDE UI & Connect Runtime modal
├── styles.css                 # Dark precision devtool styling & tokens
├── app.js                     # Monaco editor, multi-file tabs, health polling, Colab connector
├── icon.svg                   # Favicon / logo mark
├── colab_java_backend.ipynb   # Ready-to-run Google Colab CPU backend (OpenJDK 21 + FastAPI + ngrok)
├── start_local.bat            # Double-click launcher for local Windows testing
├── backend/
│   ├── server.py              # FastAPI compiler backend (/health + /run + live PTY + JAR manager)
│   └── requirements.txt       # Python dependencies
└── deploy/                    # Dockerfile, docker-compose.yml & vercel.json
```

## Option A — Google Colab CPU (Zero Local Setup)

1. Click **Open in Colab** above (or download `colab_java_backend.ipynb` from https://kerno-ide.vercel.app).
2. Confirm **Runtime → Change runtime type → CPU**.
3. Run Cells 1–4 to start OpenJDK 21 + FastAPI + tunnel (generates a fresh per-session random API token).
4. Paste the printed **Tunnel URL** and **Session API Token** into the Connect modal on https://kerno-ide.vercel.app and click **Save & Connect**.

## Option B — Local PC

1. Double-click `start_local.bat` (or run `python -m pip install -r backend/requirements.txt` then `python backend/server.py`).
2. Open **http://127.0.0.1:8000** in your browser.

> **Security Note:** No API keys, tokens, or personal credentials are stored in this repository. Each Colab/local session generates a fresh token at runtime. Never expose an unauthenticated personal backend to untrusted public code without container/VM isolation.
