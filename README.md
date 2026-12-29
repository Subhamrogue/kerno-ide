[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Subhamrogue/kerno-ide/blob/main/colab_java_backend.ipynb)

# Kerno — Online Java Compiler

A dark-mode online Java compiler IDE designed in Figma and ready to test on **Google Colab CPU** or **your local PC**.

- **Figma Design File:** https://www.figma.com/design/H3xIdGSwJd2pUeE8HFM34S
  - `01 — Kerno IDE (Success Run)` (1440×900)
  - `02 — Kerno IDE (Compile Error)` (1440×900)
  - `03 — Colab Runtime Connector` (620×542)
  - Reusable core components + `Kerno Tokens` variable collection

## Project Files
```text
D:\Kerno\
├── index.html                 # Main compiler UI (matches Figma design)
├── styles.css                 # Dark precision devtool styling & tokens
├── app.js                     # Monaco editor, multi-file tabs, error parser, Colab connector
├── colab_java_backend.ipynb   # One-click Google Colab CPU notebook (OpenJDK 21 + Cloudflared)
├── start_local.bat            # Double-click launcher for local Windows testing
└── backend/
    ├── server.py              # FastAPI compiler backend (serves UI locally + /health + /run)
    └── requirements.txt       # Python dependencies
```

## Option A — Test on Google Colab CPU (Zero Local Setup)
1. Go to [Google Colab](https://colab.research.google.com/) and upload **`colab_java_backend.ipynb`**.
2. Confirm **Runtime → Change runtime type → CPU**.
3. Click **Runtime → Run all** (installs OpenJDK 21 + FastAPI + Cloudflared free tunnel).
4. Copy the printed **Tunnel URL** (`https://xxxx.trycloudflare.com`) and **Session API Token** (`jf_live_...`).
5. Open `index.html` in your browser → click the **status pill** in the top navbar → paste the URL & token → **Save & Connect**.

## Option B — Test Locally on Your PC (OpenJDK 17 already installed!)
1. Double-click **`start_local.bat`** (or run `python -m pip install -r backend/requirements.txt` then `python backend/server.py`).
2. Open **http://127.0.0.1:8000** in your browser.
3. It auto-connects to your local OpenJDK compiler with zero tunnel needed.

## Tools Needed
### Already Installed / Connected
- **Figma MCP** — UI screens & tokens created
- **Node.js `v26.12.1` / npm `11.20.0`**
- **Python `3.12.10`**
- **OpenJDK `17.0.21.1` LTS** (`java` + `javac`)
- **Google Colab** (free CPU runtime)

### Installed Automatically for Colab Testing
- **OpenJDK 21** (`openjdk-21-jdk-headless`)
- **FastAPI + Uvicorn + Pydantic + psutil**
- **Cloudflared** (free HTTPS quick tunnel, no account or token required)

### Needed Later for Production Hosting (Moving Off Colab)
- **Container sandbox** (critical for untrusted public code!): **Docker + `nsjail` / gVisor**, or a self-hosted **Judge0 / Piston** engine
- **Backend host:** VPS (Hetzner / DigitalOcean / AWS EC2) or Fly.io / Railway (since Colab sleeps when idle)
- **Frontend host:** Vercel / Cloudflare Pages / Netlify
- **Optional:** Supabase (saved snippets, share links, user login) & domain name

> **Security Note:** Both `server.py` and the Colab notebook use lightweight pattern checks + temp directories + `-Xmx128m` + 5s timeouts, which is great for **personal testing**. Never expose them as an unauthenticated public compiler without true container/VM isolation.
