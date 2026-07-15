# Lion Hub — Backend NestJS

API bajo `/api`. Puerto por defecto `8080` (proxy del front).

## Arranque local

```bash
cp .env.example .env
npm install
npm run start:dev
```

- API: http://localhost:8080/api
- Swagger: http://localhost:8080/api/docs

## Usuarios mock

| Usuario   | Password  | Acceso                          |
|-----------|-----------|---------------------------------|
| admin     | admin     | todos los clientes              |
| embonor   | embonor   | solo `/api/embonor/*`           |
| embol     | embol     | solo `/api/embol/*`             |
| polpaico  | polpaico  | solo `/api/polpaico/*`          |

Definidos en `src/auth/users.mock.ts`. `GET /api/clients` filtra según el rol del JWT.

## Clientes

- `GET /api/clients` — catálogo (filtrado por rol)
- Embonor: `/api/embonor/{dashboard|jobs|interfaces|chart|mensajeria|certificados}`
- Embol: `/api/embol/...`
- Polpaico: `/api/polpaico/...`

Los tres módulos comparten el mock en `src/shared/mocks/client-mock.data.ts`.

## Front

El Angular en `../front` proxya `/api` → `API_URL` (default `http://localhost:8080`).
