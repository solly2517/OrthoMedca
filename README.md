# OrthoMedca — Beyond Borders (`OrthoMedca.com`)

Official importer & distributor website for **ICONN Orthopedics** in Egypt.

## Deploy on Railway

### Option A: Deploy via GitHub (recommended)
1. Push this folder to a GitHub repository.
2. In **Railway**, click **New Project → Deploy from GitHub repo** and select it.
3. Railway automatically builds the included `Dockerfile` (`nginx:alpine` bound dynamically to `$PORT`).
4. Under **Settings → Networking**, click **Generate Domain** to test, then click **+ Custom Domain** to add `www.orthomedca.com` (or `orthomedca.com`).

### Option B: Deploy directly with Railway CLI
```bash
npm i -g @railway/cli
railway login
railway init
railway up
```

## Connect `OrthoMedca.com` (IONOS DNS)
Railway requires **both** a `CNAME` record and a `TXT` ownership verification record.

- Because **IONOS** does not allow a plain `CNAME` on the bare root domain (`orthomedca.com`):
  - **Fastest option:** Add `www.orthomedca.com` in Railway, add the `CNAME` (`www` → Railway target) and `TXT` record in IONOS DNS, then set a redirect in IONOS from `orthomedca.com` → `https://www.orthomedca.com`.
  - **Alternative (root + www):** Switch `orthomedca.com`'s nameservers in IONOS to **Cloudflare (free)**, which supports CNAME flattening on `@` plus the Railway `TXT` record.
