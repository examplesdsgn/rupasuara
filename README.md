# RupaSuara — React Project (Vite)

Proyek ini adalah prototipe interaktif **RupaSuara** (Arsip Hidup Desain Visual Indonesia).

## Cara Menjalankan di Visual Studio Code
1. Ekstrak file ZIP ini dan buka foldernya di **VS Code**.
2. Buka Terminal di VS Code (`Ctrl + ~`), lalu jalankan:
   ```bash
   npm install
   npm run dev
   ```
3. Buka URL lokal yang muncul (biasanya `http://localhost:5173`).

## Struktur File
- `index.html` — Entry HTML dengan Google Fonts (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`) & Tailwind CSS CDN.
- `src/data/artefacts.js` — Data metadata artefak, palet HEX, dan koordinat *hotspot* anotasi.
- `src/components/ArtworkVisual.jsx` — Komponen visual kartu (mudah diganti `<img src="..." />` saat foto asli sudah siap).
- `src/App.jsx` — Komponen utama (Header, Search, Filter Medium, Masonry Grid, Modal Zoom & Anotasi, Modal Kontribusi).
