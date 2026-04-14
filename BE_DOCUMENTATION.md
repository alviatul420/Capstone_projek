# Dokumentasi Backend (BE) - PHP Auth System

Sistem backend ini dirancang sederhana menggunakan PHP Native untuk menangani autentikasi user.

## 1. Koneksi Database: `config/config.php`
Semua file API menggunakan file ini untuk terhubung ke database.
- **Konfigurasi**: Mengatur `host`, `username`, `password`, dan `database`.
- **Global**: Jika password database Anda berubah, cukup ubah di file ini.

---

## 2. Daftar Endpoint (API)
Backend menyediakan 4 endpoint utama yang mengembalikan data dalam format **JSON**.

### A. Register (`bagian sign in/register.php`)
Digunakan untuk membuat akun baru.
- **Method**: `POST`
- **Parameter**: `nama`, `email`, `password`
- **Output**: `{ "status": "success", "message": "Berhasil daftar" }`

### B. Login (`bagian login/login.php`)
Digunakan untuk masuk ke sistem.
- **Method**: `POST`
- **Parameter**: `email`, `password`
- **Output**: `{ "status": "success", "data": { ...user info... } }`
- **Side Effect**: Memulai `session_start()` dan menyimpan ID user di Cookie browser.

### C. Me / Status Periksa (`bagian profile/me.php`)
Digunakan untuk mengecek apakah user sedang login atau tidak.
- **Method**: `GET`
- **Output (Jika Login)**: `{ "status": "success", "data": { "nama": "...", "email": "..." } }`
- **Output (Jika Tamu)**: `{ "status": "error", "message": "Belum login" }`

### D. Logout (`bagian profile/logout.php`)
Digunakan untuk menghapus sesi.
- **Method**: `GET`
- **Output**: `{ "status": "success", "message": "Berhasil keluar" }`

---

## 3. Aturan Keamanan (CORS & Session)
Agar Frontend bisa mengakses Backend ini meskipun beda folder/project, setiap file PHP memiliki header berikut:
```php
header('Access-Control-Allow-Origin: http://localhost');
header('Access-Control-Allow-Credentials: true');
```
- **Allow-Credentials**: Wajib diset `true` agar browser mau mengirimkan Cookie Session PHP kembali ke Backend saat dipanggil oleh Frontend.

## 4. Cara Menambah API Baru
Jika Anda ingin menambah fitur (misal: Edit Profile), buatlah file PHP baru dan pastikan:
1. Melakukan `include "../config/config.php"`.
2. Melakukan `session_start()`.
3. Mengembalikan output menggunakan `echo json_encode($response)`.
