# Kerno — Production Deployment Guide

## 1. Deploy Frontend to Vercel (Static, Free)
Copy `index.html`, `styles.css`, `app.js`, and `deploy/vercel.json` (as `vercel.json`) to a Git repo or run:
```bash
npx vercel --prod
```
Anyone can open your live `https://your-Kerno.vercel.app` link and connect to either a dedicated backend or their own Google Colab CPU runtime.

## 2. Deploy 24/7 Backend with Docker (VPS / Railway / Fly.io)
From `D:\Kerno`:
```bash
export Kerno_TOKEN="jf_prod_your_long_random_secret"
docker compose -f deploy/docker-compose.yml up -d --build
```
> **Public Multi-User Safety:** For untrusted public users, put execution behind **Judge0** or **Piston** (which add `nsjail`/seccomp kernel sandboxing) instead of running untrusted code directly inside the API container.

## 3. Optional Cloud Accounts & Saved Snippets
Use **Supabase** (Postgres + Auth) if you want user accounts, saved cloud folders, and short snippet IDs instead of URL hash links (`#share=...`).
