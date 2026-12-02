
# IDENTITAS MAHASISWA

**Nama:** HERNANDI PRATAMA

**NPM:** 2371020037

**Kelas:** B/VII

**Link GitHub:** https://github.com/Hernandi14/Hernandi.git

**Link Google Drive:** https://drive.google.com/drive/folders/1HLQeOjug8t1SHTsOLfNMsB54JvCnmXTT?usp=sharing

---

# Web Kalkulator Python

Aplikasi kalkulator berbasis web menggunakan Python Flask, HTML, CSS, dan JavaScript. Backend menyediakan REST API dengan format JSON.

## Fitur
- Penjumlahan, pengurangan, perkalian, pembagian
- Persentase, pangkat, dan akar kuadrat
- Riwayat perhitungan selama halaman dibuka
- Validasi input dan pesan error
- REST API JSON
- Dockerfile dan unit test

## Persyaratan
- Python 3.10 atau lebih baru
- Browser modern
- (Opsional) Docker Desktop

## Menjalankan di Windows

1. Ekstrak folder proyek.
2. Buka folder `web_kalkulator_python` di VS Code.
3. Buka terminal pada folder tersebut.
4. Buat virtual environment:

```powershell
py -m venv venv
.\venv\Scripts\activate
```

5. Instal Flask dan dependensi:

```powershell
pip install -r requirements.txt
```

6. Jalankan aplikasi:

```powershell
python app.py
```

7. Buka browser ke `http://127.0.0.1:5000`.

## Menjalankan di Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

Lalu buka `http://127.0.0.1:5000`.

## REST API

### Cek status

`GET /api/health`

Contoh respons:

```json
{"status":"ok","message":"Calculator API is running"}
```

### Melakukan perhitungan

`POST /api/calculate`

Header: `Content-Type: application/json`

Contoh request:

```json
{"operation":"add","a":10,"b":5}
```

Contoh respons:

```json
{"operation":"add","a":10,"b":5,"result":15.0}
```

Operasi yang tersedia: `add`, `subtract`, `multiply`, `divide`, `power`, `percent`, `sqrt`.

Operasi `sqrt` cukup memakai `a`; untuk operasi lainnya gunakan `a` dan `b`.

Contoh error pembagian dengan nol:

```json
{"error":"Tidak dapat membagi dengan nol."}
```

Kode status yang digunakan:
- 200: berhasil
- 400: input tidak valid
- 404: endpoint tidak ditemukan
- 500: kesalahan server

## Pengujian

Jalankan:

```bash
python -m unittest discover -s tests -v
```

## Menjalankan dengan Docker

Pastikan Docker Desktop sudah berjalan, kemudian dari folder proyek jalankan:

```bash
docker build -t web-kalkulator .
docker run --name kalkulator -p 5000:5000 web-kalkulator
```

Buka `http://localhost:5000`.

Untuk menghentikan container tekan `Ctrl+C` atau jalankan:

```bash
docker stop kalkulator
```

Jika nama container sudah dipakai, hapus dengan:

```bash
docker rm kalkulator
```

## Struktur Folder

```text
web_kalkulator_python/
├── app.py
├── calculator.py
├── requirements.txt
├── Dockerfile
├── .dockerignore
├── README.md
├── templates/
│   └── index.html
├── static/
│   ├── style.css
│   └── script.js
└── tests/
    └── test_calculator.py
```

## Penerapan Materi Tugas

| Materi | Implementasi |
|---|---|
| Variabel dan tipe data | `current`, `stored`, `operation`, angka dan string |
| Operator | `+`, `-`, `*`, `/`, pangkat, persen |
| Percabangan | `if/elif` pada kalkulator dan API |
| Perulangan | Perulangan riwayat pada JavaScript |
| Function/method | `calculate()`, `inputDigit()`, `render()` |
| Struktur data | Dictionary operasi dan list riwayat |
| Encapsulation | `__supported_operations` pada class `Calculator` |
| Inheritance | `ScientificCalculator` mewarisi `Calculator` |
| REST API & JSON | `GET /api/health`, `POST /api/calculate` |
| Error handling | `try/except`, validasi, HTTP status |
| Docker | `Dockerfile` |

## Saran Tahapan Commit GitHub (Minimal 5)

Lakukan commit secara bertahap, jangan hanya satu kali upload:

1. `git add calculator.py && git commit -m "Membuat logika kalkulator dan class OOP"`
2. `git add app.py && git commit -m "Menambahkan REST API dan validasi input"`
3. `git add templates static && git commit -m "Membuat antarmuka web kalkulator"`
4. `git add tests && git commit -m "Menambahkan unit test kalkulator"`
5. `git add Dockerfile .dockerignore requirements.txt README.md && git commit -m "Menambahkan konfigurasi Docker dan dokumentasi"`

Contoh membuat repositori:

```bash
git init
git branch -M main
git remote add origin https://github.com/USERNAME/web-kalkulator-python.git
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub milikmu. Pastikan setiap tahap commit dilakukan setelah file terkait dibuat, lalu push seluruh commit ke GitHub.

## Catatan

Riwayat perhitungan disimpan sementara di browser dan akan hilang ketika halaman dimuat ulang.

Aplikasi ini merupakan proyek pembelajaran, bukan kalkulator keuangan presisi tinggi.
