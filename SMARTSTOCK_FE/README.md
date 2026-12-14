# SmartStock Frontend

React 19 + Vite + TypeScript + Tailwind CSS v4 frontend for the SmartStock ERP backend.

## Run

```powershell
# Terminal 1 — backend (port 8080)
cd D:\AnuragHirukude\sp\SMARTSTOCK\SMARTSTOCK_BE
.\mvnw.cmd spring-boot:run

# Terminal 2 — frontend (port 5173)
cd D:\AnuragHirukude\sp\SMARTSTOCK\SMARTSTOCK_FE
npm install
npm run dev
```

Open http://localhost:5173

The backend base URL defaults to `http://localhost:8080`. Override it with a
`.env.local` file:

```properties
VITE_API_URL=http://localhost:8080
```

## Screens

All dashboard screens are protected: they require a valid JWT and redirect to
`/login` when the session is missing or expired. Data is static UI until the
matching module API is built.

| Screen | Route | Status |
|---|---|---|
| Login | `/login` | Wired to `POST /api/auth/login` |
| Register | `/register` | Wired to `POST /api/auth/register` |
| Forgot password | `/forgot-password` | UI preview (API is Phase 2) |
| OTP reset | `/reset-password` | UI preview (API is Phase 2) |
| Dashboard | `/dashboard` | Static UI, guarded — default landing page |
| Products | `/products` | Static UI, guarded |
| Inventory | `/inventory` | Static UI, guarded |
| Orders | `/orders` | Static UI, guarded |
| Purchase Orders | `/purchase-orders` | Static UI, guarded |
| Warehouses | `/warehouses` | Static UI, guarded |
| Team Management | `/users` | Static UI, guarded |
| Customers | `/customers` | Static UI, guarded |
| Suppliers | `/suppliers` | Static UI, guarded |
| Reports | `/reports` | Static UI, guarded |

The JWT is stored in `localStorage` under `smartstock.token`. Protected routes
call `GET /api/auth/me` on load, and redirect to `/login` when the token is
missing or invalid.

Test account (created while wiring the backend):

```text
email:    admin@smartstock.test
password: Password123
```

## Build

```powershell
npm run build
```
