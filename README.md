# Secure & Observable RESTful API (WSE Praktikum 8)

Proyek ini adalah implementasi RESTful API tingkat lanjut untuk manajemen artikel.
Fitur utama meliputi Authentication (JWT), Authorization (RBAC), Security Hardening, dan Observability.

**Nama:** <Nama Anda>
**NIM:** <NIM Anda>

## Fitur Utama
- **CRUD Articles:** Create, Read (Pagination, Search, Filter), Update, Delete.
- **Security:** JWT (Access & Refresh Token), Password Hashing (Bcrypt), Rate Limiting, Helmet, CORS.
- **RBAC:** Role `admin` dan `user`. User hanya bisa edit artikel miliknya.
- **Observability:** Structured Logging (Pino) dengan Correlation-ID.
- **Documentation:** OpenAPI 3.1 (Swagger UI).

## Cara Menjalankan

1. **Clone Repository**
   ```bash
   git clone [https://github.com/](https://github.com/)<USERNAME>/<REPO>.git
   cd <REPO>