# 🧪 Guía de Testing - Backend App

## Servidores Disponibles

### 🔵 Servidor de Desarrollo (Puerto 3000)
- **Comando**: `npm run dev`
- **Base de datos**: `mysql_app` (PRODUCCIÓN)
- **Uso**: Desarrollo normal de la aplicación
- **⚠️ IMPORTANTE**: NO usar para pruebas manuales

### 🟡 Servidor de Test (Puerto 4001)
- **Comando**: `npm run dev:test`
- **Base de datos**: `test_backend_app` (TESTING)
- **Uso**: Pruebas manuales con curl/Postman
- **✅ SEGURO**: Usar para todas las validaciones manuales

---

## Cómo Hacer Pruebas

### 1. **Pruebas Automáticas (Jest)**
```bash
# Ejecutar todos los tests
npm test

# Los tests usan su propia BD de test automáticamente
```

### 2. **Pruebas Manuales (curl/Postman)**

#### ⚠️ SIEMPRE usar el servidor de test:
```bash
# 1. Iniciar servidor de test
npm run dev:test

# 2. Hacer pruebas en puerto 4001
curl -X POST http://localhost:4001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "test@test.com", "password": "123"}'
```

### 3. **Verificar Base de Datos**
```bash
# Verificar datos en BD real (NO debería tener datos de test)
node check-data.js

# Limpiar datos de test si aparecen en BD real
node clean-test-data.js
```

---

## Resumen de Puertos

| Servidor | Puerto | Base de Datos | Uso |
|----------|--------|---------------|-----|
| Desarrollo | 3000 | `mysql_app` | Desarrollo normal |
| Test Manual | 4001 | `test_backend_app` | Pruebas manuales |
| Jest | N/A | `test_backend_app` | Tests automáticos |

---

## ✅ Reglas de Oro

1. **Desarrollo normal**: `npm run dev` (puerto 3000)
2. **Pruebas manuales**: `npm run dev:test` (puerto 4001)
3. **Tests automáticos**: `npm test`
4. **NUNCA** hacer pruebas manuales en puerto 3000

---

## Scripts Útiles

- `npm run dev` - Servidor desarrollo
- `npm run dev:test` - Servidor para tests manuales
- `npm test` - Tests automáticos
- `node check-data.js` - Verificar datos en BD real
- `node clean-test-data.js` - Limpiar datos de test