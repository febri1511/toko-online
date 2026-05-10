# PROJECT RULES

## Standar Proyek Toko Online MVP (Next.js, TypeScript, Tailwind)

1. Semua kode di dalam folder `src/`, App Router.
2. Import absolute gunakan alias `@/` (mapping ke `src/`).
3. Semua logic dipecah sesuai feature: auth, products, cart, checkout, orders, admin.
4. Hanya admin (role=ADMIN) yang bisa akses halaman admin CRUD via guard.
5. Validasi input selalu gunakan Zod untuk form/action apapun.
6. Jangan pernah menyimpan password **tanpa** hashing/pepper (gunakan crypto.scrypt).
7. Untuk env production, admin seed lewat ENV first-deploy (bukan kredensial default).
8. .env TIDAK BOLEH DI COMMIT!
9. PR/MR harus lolos lint & build tanpa error/warning.
10. Selalu update sekumpulan script alias: dev, build, lint, format, typecheck (lihat package.json).

 > Update rules sesuai scope/fase project!
