## 📸 Dokumentasi & Pengujian API (Screenshots)

### 1. Registrasi Pengguna (`POST /api/register`)
Mendaftarkan akun user baru dengan password yang otomatis di-hash (Bcrypt).
![Register Screenshot](screenshot/REGISRTER.png)

### 2. Login Pengguna (`POST /api/login`)
Melakukan login untuk mendapatkan token autentikasi JWT.
![Login Screenshot](screenshot/LOGIN.png)

### 3. Mengambil Data Komik (`GET /api/komik`)
Membaca semua list komik yang ada di database (Public).
![Read Komik Screenshot](screenshot/READ.png)

### 4. Membuat Komik Baru (`POST /api/komik` - Protected)
Menambahkan komik baru dengan menyertakan token JWT di header Authorization.
![Create Komik Screenshot](screenshot/CREATE.png)

### 5. Memperbarui Data Komik (`PUT /api/komik/:id` - Protected)
Mengupdate data komik yang sudah terdaftar menggunakan token JWT.
![Update Komik Screenshot](screenshot/UPDATE.png)

### 6. Menghapus Komik (`DELETE /api/komik/:id` - Protected)
Menghapus komik dari database menggunakan token JWT.
![Delete Komik Screenshot](screenshot/DELETE.png)
