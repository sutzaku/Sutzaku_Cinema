📄 PRODUCT REQUIREMENTS DOCUMENT (PRD)
🎬 Movie Web App (TMDB आधारित)
1. 🧠 OVERVIEW
1.1 Deskripsi Produk

Website film berbasis web modern yang memungkinkan pengguna untuk:

Menjelajahi film populer
Mencari film
Melihat detail film
Menyimpan film favorit
Mengelola akun pengguna

Aplikasi menggunakan API dari TMDB sebagai sumber data utama.

1.2 Tujuan Produk
Sebagai media pembelajaran fullstack (React + Backend)
Sebagai portfolio project profesional
Sebagai simulasi aplikasi streaming (tanpa video)

2. 🎯 TARGET USER
2.1 Segmentasi
Umum (semua umur)
Pengguna internet yang suka film
2.2 Karakteristik
Suka browsing film
Ingin cari rekomendasi cepat
Tidak butuh fitur kompleks seperti streaming

3. ⚙️ TECH STACK
Frontend
React.js
CSS / Tailwind (disarankan biar gak jelek)
Axios / Fetch API
Backend
Node.js + Express
Database: MongoDB (simple dan cocok pemula)
API
TMDB API

4. 🎬 FITUR UTAMA
4.1 Film Browsing
Menampilkan:
Popular movies
Top rated
Trending
4.2 Search Film
Input pencarian
Hasil real-time (debounce optional)
4.3 Detail Film

Menampilkan:

Poster
Judul
Rating
Genre
Overview
Release date
4.4 User Authentication
Register
Login
Logout
4.5 Favorite System
Simpan film ke favorit
Hapus dari favorit
Halaman khusus favorit
4.6 UI Modern
Dark theme
Warna utama: hijau elegan (dark green + neon accent)
Responsive (mobile + desktop)

5. 🧩 HALAMAN (PAGES)
5.1 Home
Popular movies
Trending
5.2 Search Page
Hasil pencarian
5.3 Movie Detail Page
Detail lengkap film
5.4 Login / Register
Form user
5.5 Favorite Page
List film favorit user
5.6 Profile Page (optional tapi keren)
Info user
History aktivitas (optional)

6. 🔄 USER FLOW
6.1 Flow Utama
User buka website
Melihat film populer
Klik film → detail
Login
Simpan ke favorit
6.2 Flow Search
User ketik di search
Data diambil dari TMDB
Ditampilkan di UI|

7. 🗄️ BACKEND SYSTEM
7.1 Database Structure (Sederhana)
User
{
  "username": "string",
  "email": "string",
  "password": "hashed",
  "favorites": ["movieId"]
}
7.2 API Endpoint
Auth
POST /register
POST /login
User
GET /user
POST /favorite
DELETE /favorite

8. 🎨 DESIGN GUIDELINE
8.1 Warna
Background: hitam / dark
Primary: hijau gelap (#0f172a + green accent)
Accent: neon green
8.2 Style
Clean
Minimalis
Card-based layout (kayak Netflix)

9. 📈 NON-FUNCTIONAL REQUIREMENTS
Responsive
Loading cepat
UI smooth
Error handling (minimal)