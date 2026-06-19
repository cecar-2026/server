# Server (NestJS + Mongo Atlas)

Backend base del nuevo APIP usando NestJS, con estructura por capas para separar responsabilidades.

## Capas

- `src/domain`: tipos y contratos de dominio.
- `src/application`: casos de uso.
- `src/presentation`: controladores HTTP.
- `src/infrastructure`: configuracion e integraciones.

## Modulos implementados

- auth
- users
- histories
- scenes
- tests
- status
- planner
- activities
- uploads

## Variables de entorno

Crear `.env` desde `.env.example`:

```bash
cp .env.example .env
```

Variables:

- `PORT`: puerto de la API (default: 3001)
- `MONGODB_URI`: cadena de conexion de MongoDB Atlas

## Ejecutar

```bash
npm install
npm run start:dev
```

## Endpoint base

- `GET /api/health`

## Endpoints disponibles

- `POST /api/users`
- `GET /api/users`
- `GET /api/users/me`
- `GET /api/users/:id`
- `PATCH /api/users/:id`
- `DELETE /api/users/:id`

- `POST /api/auth/login`

- `POST /api/history`
- `GET /api/history`
- `GET /api/history/:id`
- `PUT /api/history/:id`
- `DELETE /api/history/:id`
- `PUT /api/history/:id/introduction`
- `DELETE /api/history/:historyId/introduction/:id`

- `GET /api/scenes`
- `GET /api/scene/:id`
- `POST /api/scenes`
- `PUT /api/scenes/:id`
- `DELETE /api/scenes/:id`

- `POST /api/tests`
- `GET /api/tests`
- `GET /api/tests/:id`
- `GET /api/tests/student/:studentId`
- `PATCH /api/tests/:id`
- `DELETE /api/tests/:id`

- `POST /api/status`
- `GET /api/students/:studentId/status`

- `POST /api/planner`
- `POST /api/generate_plan`
- `GET /api/planner/students`
- `GET /api/planner/student/:idStudent`

- `POST /api/activitiesH5P`
- `POST /api/upload`

Todos los endpoints, excepto crear usuario y login, estan protegidos por JWT.

## RBAC

Roles soportados:

- `admin`
- `teacher`
- `student`

Reglas aplicadas:

- Escritura de contenido (historias, escenas, tests, planner, status, upload, activities): `admin` y `teacher`
- Lectura de contenido academico: `admin`, `teacher` y `student`
- Gestion de usuarios (listar, ver por id, actualizar, eliminar): `admin`
- Perfil propio (`/api/users/me`): cualquier usuario autenticado
- Ownership para `student`: solo puede consultar sus propios recursos en rutas por `studentId` y en consulta de test por id

Este ownership se valida en doble capa:

- Capa de entrada (controllers)
- Capa de aplicacion (services)

## Pruebas de autorizacion

Se agregaron pruebas unitarias para validar RBAC y ownership en:

- `roles.guard`
- `tests.service`
- `status.service`
- `planner.service`
