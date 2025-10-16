# Task Manager (React + Node.js + Prisma + PostgreSQL)
Aplikasi Task Manager internal untuk Project Manager agar mudah mencatat dan memantau tugas anggota tim.
Fitur meliputi:
- Login (JWT)
- CRUD Task + tanggal dibuat, mulai, dan selesai
- Status tugas: Belum Dimulai, Sedang Dikerjakan, Selesai
- Riwayat aktivitas (Task Log)
- Filter berdasarkan status
- Dashboard ringkas (status summary, top aktif, log terbaru)

## Teknologi yang Digunakan
- Frontend: React + Vite + React Router DOM
- Backend: Node.js (Express)
- ORM & Migration: Prisma
- Database: PostgreSQL
- Auth: JWT + Bcrypt
- Styling: CSS murni (custom styles)

## persiapan database
buat database di postgres dengan nama task_manager

## instalasi Backend
cd backend  <br>
npm install

### konfigurasi .env
buat file .env di dalam folder backend/: <br>
isi file tersebut dengan contoh berikut: <br>
Prisma <br>
DATABASE_URL="postgresql://postgres:@localhost:5432/task_manager?schema=public" <br>
PORT=4000 <br>
JWT_SECRET=super-secret-key <br>
ADMIN_EMAIL=pm@example.com <br>
ADMIN_PASSWORD=changeme123

### jalankan migrasi prisma
npx prisma migrate dev --name init <br>
npx prisma generate

### seed admin user
npm run seed:user

### jalankan server 
npm run dev

## instalasi frontend
cd ../frontend <br>
npm install

### Konfigurasi file .env
Buat file frontend/.env: <br>
VITE_API_URL=http://localhost:4000

### Jalankan development server
npm run dev

### Login
Gunakan akun yang sudah di-seed: <br>
Email: pm@example.com <br>
Password: changeme123
