# undangan-parallax

Undangan pernikahan digital interaktif berbasis parallax & scroll animation, siap dideploy sebagai Static Assets di **Cloudflare Workers**.

## Deploy ke Cloudflare Workers

### 1. Lewat Dashboard Cloudflare (Git Integration)
1. Push repositori ini ke GitHub (`git push -u origin main`).
2. Buka **Cloudflare Dashboard → Workers & Pages → Create → Workers → Import a repository**.
3. Pilih repositori `undangan-parallax`:
   - **Build command**: *(kosongkan)*
   - **Deploy command**: `npx wrangler deploy`
   - **Root directory**: `/` *(default)*

### 2. Lewat CLI (Wrangler)
```bash
npx wrangler login
npx wrangler deploy
```

Preview lokal dengan runtime Cloudflare Workers:
```bash
npm run cf:dev
```

## Development Lokal (Editor Visual)
Jalankan server lokal (atau klik dua kali `mulai-dev.bat`):
```bash
npm run dev
```
Lalu buka `http://localhost:8080/?dev`.
