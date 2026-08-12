# Inventory Management System

Full-stack CRUD app: Products & Suppliers, JWT admin login, image upload, low-stock alerts.

## Stack
- Backend: Node.js + Express + Sequelize (SQLite)
- Frontend: React (Vite)
- Auth: JWT + bcrypt-hashed passwords

## Setup

### 1. Server
```
cd server
npm install
npm run dev
```
Server runs on http://localhost:5000
A default admin user is auto-seeded on first run:
- username: `admin`
- password: `admin123`

### 2. Client
```
cd client
npm install
npm run dev
```
Client runs on http://localhost:5173 (proxies /api and /uploads to the server)

## Features
- Product List: table view, low-stock (<5) highlighted in red, search by name, filter by supplier
- View Product: full details incl. image and supplier name
- Add/Edit Product: form with image file upload (multer), supplier dropdown
- Supplier List / Add / Edit: name, contact email, phone
- Admin Login: JWT-based, protected routes redirect to /login if not authenticated
- Passwords hashed with bcrypt
- Client + server-side validation, with clear field-level error messages
- Responsive layout (mobile/tablet/desktop) with collapsing nav menu
