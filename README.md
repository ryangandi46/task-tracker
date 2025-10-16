# Task Manager (React + Node.js + Prisma + PostgreSQL)
Aplikasi Task Manager internal untuk Project Manager agar mudah mencatat dan memantau tugas anggota tim.
Fitur meliputi:
Login (JWT)
CRUD Task + tanggal dibuat, mulai, dan selesai
Status tugas: Belum Dimulai, Sedang Dikerjakan, Selesai
Riwayat aktivitas (Task Log)
Filter berdasarkan status
Dashboard ringkas (status summary, top aktif, log terbaru)

## Teknologi yang Digunakan
Frontend: React + Vite + React Router DOM
Backend: Node.js (Express)
ORM & Migration: Prisma
Database: PostgreSQL
Auth: JWT + Bcrypt
Styling: CSS murni (custom styles)

## persiapan database
buat database di postgres dengan nama task_manager

## instalasi Backend
cd backend
npm install

### konfigurasi .env
buat file .env di dalam folder backend/:
isi file tersebut dengan contoh berikut:
Prisma
DATABASE_URL="postgresql://postgres:@localhost:5432/task_manager?schema=public"
PORT=4000
JWT_SECRET=super-secret-key
ADMIN_EMAIL=pm@example.com
ADMIN_PASSWORD=changeme123

### jalankan migrasi prisma
npx prisma migrate dev --name init
npx prisma generate

### seed admin user
npm run seed:user

### jalankan server 
npm run dev

## instalasi frontend
cd ../frontend
npm install

### Konfigurasi file .env
Buat file frontend/.env:
VITE_API_URL=http://localhost:4000

### Jalankan development server
npm run dev

### Login
Gunakan akun yang sudah di-seed:
Email: pm@example.com
Password: changeme123
