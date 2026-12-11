# Digital E-Bus Pass — Bengaluru Smart City & Suburban Bus Transit Portal

A modern, full-stack Indian Public Bus Transit E-Pass Management Website tailored for **Bengaluru**, built with **React + React Router + Tailwind CSS**, **Java Spring Boot**, and **MySQL**.

## Folder Structure
- `database/` — Standalone MySQL `schema.sql` and `data.sql`
- `springboot-backend/` — Java Spring Boot REST API (`Controller -> Service -> Repository -> Entity/DTO`)
- `react-frontend/` — Responsive React SPA with Dark/Light mode, Front & Back QR Pass with PDF/PNG downloads, and `/admin/users` DB inspector

## Setup Instructions

### 1. MySQL Database
1. Start MySQL Server on port `3306`.
2. Run `database/schema.sql` and `database/data.sql` in MySQL Workbench or CLI:
   ```sql
   SOURCE database/schema.sql;
   SOURCE database/data.sql;
   ```
3. Update `spring.datasource.username` and `spring.datasource.password` inside `springboot-backend/src/main/resources/application.properties` if your MySQL credentials differ from `root`/`root`.

### 2. Spring Boot Backend
1. Ensure Java 17/21 LTS and Maven 3.9+ are installed.
2. Run:
   ```bash
   cd springboot-backend
   mvn spring-boot:run
   ```
3. The REST API starts on `http://localhost:8080`.

### 3. Inspecting Logged-In Users & Issued Bus Passes
- **Web Admin Table**: Open `http://localhost:5173/admin/users` (also linked as **Admin / DB Records** in the footer).
- **REST JSON Endpoints**:
  - `GET http://localhost:8080/api/admin/users` — returns all registered/logged-in users (`id`, `fullName`, `email`, `phone`, `role`, `loginCount`, `lastLoginAt`, `createdAt`).
  - `GET http://localhost:8080/api/admin/passes` — returns all issued bus passes and simulated payment records.
- **Direct MySQL Queries (`ebuspass_db`)**:
  ```sql
  USE ebuspass_db;
  SHOW TABLES;
  SELECT id, full_name, email, phone, role, login_count, last_login_at, created_at FROM users;
  SELECT pass_number, applicant_name, route_zone, total_fare, payment_status, transaction_ref FROM bus_passes;
  SELECT * FROM payments;
  ```

### 4. React Frontend
1. Ensure Node.js 18+ is installed.
2. Run:
   ```bash
   cd react-frontend
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.
4. Demo login credentials: `aarav.sharma@gmail.com` / `demo1234`.
