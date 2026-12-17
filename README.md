# Jejak Harian — Full-Stack (Gratis di Vercel + Supabase)

Aplikasi mencatat harian sederhana & modern dengan 3 bagian utama:
1. **Hari ini belajar apa saja?**
2. **Apa yang dialami hari ini?**
3. **Apa yang sudah dilakukan hari ini?**

## Cara Deploy Gratis (Tanpa Kartu Kredit)

### 1. Siapkan Database PostgreSQL Gratis di Supabase
1. Buka https://supabase.com dan buat project baru (Free tier).
2. Buka menu **SQL Editor**, paste isi file `schema.sql`, lalu klik **Run**.
3. Masuk ke **Project Settings → API**, salin:
   - `Project URL` → untuk `SUPABASE_URL`
   - `anon public key` → untuk `SUPABASE_ANON_KEY`

### 2. Upload & Deploy Gratis di Vercel
1. Upload folder ini ke repository GitHub baru.
2. Buka https://vercel.com, pilih **Add New → Project**, lalu import repo tersebut.
3. Di bagian **Environment Variables**, tambahkan:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
4. Klik **Deploy**.

### 3. Hubungkan Frontend ke API
Setelah deploy selesai, buka URL aplikasi kamu (misal `https://jejak-harian.vercel.app`), klik tombol **API & DB** di kanan atas, lalu masukkan:
- `https://jejak-harian.vercel.app/api/entries`
(Kosongkan API Key jika memakai endpoint `/api/entries` Vercel).

Atau kamu bisa langsung terhubung ke REST API Supabase:
- URL: `https://YOUR_PROJECT_ID.supabase.co/rest/v1/journal_entries`
- API Key: `SUPABASE_ANON_KEY`

## Catatan Keamanan
Policy RLS di `schema.sql` dibuat terbuka agar mudah dicoba. Untuk penggunaan pribadi jangka panjang, aktifkan **Supabase Auth** dan batasi policy `journal_entries` menggunakan `auth.uid() = user_id`.
