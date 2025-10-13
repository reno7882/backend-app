# Backend Microservices - Docker Architecture

Sistema de microservicios con Docker para gestión de servicios y autenticación.

## 🏗️ Arquitectura

```
Frontend (Puerto 3000) 
    ↓
Auth Service (Puerto 4000) ← JWT Authentication
    ↓
Service Service (Puerto 5000) ← Role-based Access
    ↓
MySQL Database (Puerto 3307)
```

## 🚀 Inicio Rápido

### 1. Levantar microservicios
```bash
npm run microservices
```

### 2. Crear SuperAdmin
```bash
npm run create-admin
```

### 3. Crear servicios de ejemplo
```bash
npm run create-services
```

### 4. Acceder a la aplicación
- **Frontend:** http://localhost:3000
- **Login:** superadmin@microservices.com / SuperAdmin123!

## 📦 Servicios

### Auth Service (Puerto 4000)
- Registro y login de usuarios
- Generación y verificación de JWT
- Gestión de roles (cliente, admin, superadmin)

### Service Service (Puerto 5000)
- CRUD de servicios
- Control de acceso basado en roles
- API pública y privada

### Web Server (Puerto 3000)
- Interfaz web para los microservicios
- Páginas HTML con JavaScript para comunicación

### MySQL Database (Puerto 3307)
- Base de datos compartida
- Encoding UTF-8 para caracteres especiales

## 🔧 Comandos Útiles

```bash
# Iniciar microservicios
npm run microservices

# Detener microservicios  
npm run microservices:stop

# Reconstruir imágenes
npm run microservices:build

# Iniciar solo servidor web
npm start

# Modo desarrollo
npm run dev
```

## 👥 Usuarios por Defecto

| Rol | Email | Password | Descripción |
|-----|-------|----------|-------------|
| superadmin | superadmin@microservices.com | SuperAdmin123! | Acceso total |
| admin | admin@test.com | admin123 | Gestión |
| cliente | cliente@test.com | cliente123 | Solo lectura |

## 🛠️ Estructura del Proyecto

```
backend-app/
├── auth-service/          # Microservicio de autenticación
├── service-service/       # Microservicio de servicios
├── public/               # Frontend web
├── scripts/              # Scripts de utilidad
├── docker-compose.yml    # Configuración Docker
└── server.js            # Servidor web
```