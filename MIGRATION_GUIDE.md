# 🚀 Guía de Migración: MongoDB → MySQL

## 📋 Resumen de Cambios

Este proyecto ha sido migrado de **MongoDB con Mongoose** a **MySQL con Sequelize**. A continuación se detallan todos los cambios realizados.

## 🔄 Cambios Principales

### 1. **Dependencias Actualizadas**
- ❌ Removido: `mongoose`, `mongodb-memory-server`
- ✅ Agregado: `mysql2`, `sequelize`

### 2. **Configuración de Base de Datos**
- **Archivo**: `src/config/db.js`
- **Cambio**: De Mongoose a Sequelize
- **Nuevas variables de entorno**:
  ```
  DB_HOST=localhost
  DB_PORT=3306
  DB_NAME=backend_app
  DB_USER=root
  DB_PASSWORD=
  ```

### 3. **Modelos Convertidos**
- **User.js**: Convertido de Mongoose Schema a Sequelize Model
- **Service.js**: Convertido de Mongoose Schema a Sequelize Model
- **Nuevo**: `src/models/index.js` - Define relaciones entre modelos

### 4. **Controladores Actualizados**
- **auth.controller.js**: Métodos adaptados para Sequelize
- **service.controller.js**: CRUD operations convertidas a Sequelize

## 🛠️ Instalación y Configuración

### 1. **Instalar Dependencias**
```bash
npm install
```

### 2. **Configurar Variables de Entorno**
Copia `env.example` a `.env` y configura:
```bash
cp env.example .env
```

Edita `.env` con tus credenciales de MySQL:
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=backend_app
DB_USER=tu_usuario
DB_PASSWORD=tu_password
JWT_SECRET=tu_jwt_secret_muy_seguro
```

### 3. **Configurar Base de Datos**
```bash
# Crear base de datos y datos de ejemplo
npm run setup-db

# O solo crear super admin
npm run create-admin
```

### 4. **Iniciar Servidor**
```bash
npm run dev
```

## 📊 Estructura de Base de Datos

### Tabla `users`
```sql
- id (INT, PK, AUTO_INCREMENT)
- username (VARCHAR, UNIQUE)
- email (VARCHAR, UNIQUE)
- password (VARCHAR)
- role (ENUM: 'admin', 'cliente', 'superadmin')
- createdAt (DATETIME)
- updatedAt (DATETIME)
```

### Tabla `services`
```sql
- id (INT, PK, AUTO_INCREMENT)
- nombre (VARCHAR)
- descripcion (TEXT)
- precio (DECIMAL(10,2))
- creadoPor (INT, FK → users.id)
- createdAt (DATETIME)
- updatedAt (DATETIME)
```

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Producción
npm start

# Configurar base de datos completa
npm run setup-db

# Crear solo super admin
npm run create-admin

# Tests
npm test
```

## 🚨 Notas Importantes

1. **IDs**: Los IDs ahora son enteros en lugar de ObjectId de MongoDB
2. **Relaciones**: Se mantienen las relaciones entre User y Service
3. **Validaciones**: Todas las validaciones de express-validator siguen funcionando
4. **Autenticación**: JWT y bcrypt siguen funcionando igual
5. **Roles**: Sistema de roles (admin, cliente, superadmin) se mantiene

## 🐛 Solución de Problemas

### Error de Conexión a MySQL
- Verifica que MySQL esté ejecutándose
- Confirma las credenciales en `.env`
- Asegúrate de que la base de datos existe

### Error de Modelos
- Ejecuta `npm run setup-db` para crear las tablas
- Verifica que las relaciones estén bien definidas

### Error de Dependencias
- Ejecuta `npm install` para instalar las nuevas dependencias
- Verifica que no haya conflictos de versiones

## 📈 Beneficios de la Migración

1. **Rendimiento**: MySQL es más eficiente para consultas complejas
2. **ACID**: Transacciones más robustas
3. **Estandarización**: SQL es un estándar universal
4. **Herramientas**: Mejor soporte de herramientas de administración
5. **Escalabilidad**: Mejor para aplicaciones enterprise

## 🎯 Próximos Pasos

1. Configura tu servidor MySQL
2. Ejecuta `npm run setup-db`
3. Prueba la aplicación
4. Migra datos existentes si es necesario
5. Actualiza documentación de API si es necesario

¡La migración está completa! 🎉
