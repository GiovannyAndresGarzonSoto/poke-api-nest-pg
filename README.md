# PokeAPI NestJS

REST API para gestionar Pokemon, tipos, habilidades, movimientos, grupos huevo y clases de movimiento. Versión en NestJS + PostgreSQL (Neon) del proyecto original poke-api-node-mongo.

## Stack

- **Runtime:** Bun
- **Framework:** NestJS 11 (SWC compiler)
- **ORM:** TypeORM 1.0
- **DB:** PostgreSQL en Neon
- **Auth:** JWT + bcryptjs
- **Uploads:** Cloudinary + Multer

## Instalación

```bash
bun install
```

## Variables de entorno

Copiar `.env.example` a `.env` y completar los valores:

```env
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require
JWT_SECRET=tu-secreto-jwt
CLOUDINARY_NAME=tu-cloud-name
CLOUDINARY_KEY=tu-api-key
CLOUDINARY_SECRET=tu-api-secret
PORT=3000
```

## Correr

```bash
# desarrollo
bun run start:dev

# producción
bun run build
bun run start:prod
```

## Endpoints

### Auth

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/signup` | Registro (envía email de activación) |
| POST | `/api/auth/signin` | Login → JWT |
| PUT | `/api/auth/email-activate` | Activar cuenta con token |
| PUT | `/api/auth/forgot-password` | Solicitar reseteo de contraseña |
| PUT | `/api/auth/reset-password` | Resetear contraseña |

### Types

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/types` | Listar todos |
| GET | `/api/types/:id` | Obtener uno |
| POST | `/api/types` | Crear |
| PATCH | `/api/types/:id` | Actualizar |
| DELETE | `/api/types/:id` | Eliminar |

### Groups

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/groups` | Listar todos |
| GET | `/api/groups/:id` | Obtener uno |
| POST | `/api/groups` | Crear |
| PATCH | `/api/groups/:id` | Actualizar |
| DELETE | `/api/groups/:id` | Eliminar |

### Abilities

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/abilities` | Listar todos |
| GET | `/api/abilities/:id` | Obtener uno |
| POST | `/api/abilities` | Crear |
| PATCH | `/api/abilities/:id` | Actualizar |
| DELETE | `/api/abilities/:id` | Eliminar |

### Classes

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/classes` | Listar todos |
| GET | `/api/classes/:id` | Obtener uno |
| POST | `/api/classes` | Crear |
| PATCH | `/api/classes/:id` | Actualizar |
| DELETE | `/api/classes/:id` | Eliminar |

### Moves

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/moves` | Listar todos |
| GET | `/api/moves/:id` | Obtener uno |
| POST | `/api/moves` | Crear |
| PATCH | `/api/moves/:id` | Actualizar |
| DELETE | `/api/moves/:id` | Eliminar |

### Pokemon

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/pokemon` | Listar todos |
| GET | `/api/pokemon/:id` | Obtener uno |
| POST | `/api/pokemon` | Crear |
| PATCH | `/api/pokemon/:id` | Actualizar |
| DELETE | `/api/pokemon/:id` | Eliminar |

## Formateo

```bash
bun run format   # prettier
bun run lint     # eslint
```
