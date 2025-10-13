#!/bin/bash
# scripts/createSuperAdminMicroservices.sh

echo "🌱 Creando SuperAdmin para microservicios..."

# Esperar que los servicios estén listos
echo "⏳ Esperando que los microservicios estén listos..."
sleep 3

# Crear SuperAdmin
echo "👑 Creando SuperAdmin..."
SUPERADMIN_RESPONSE=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Super Admin",
    "email": "superadmin@backend.com",
    "password": "SuperAdmin123!",
    "rol": "superadmin"
  }')

echo "SuperAdmin Response: $SUPERADMIN_RESPONSE"

# Crear Admin
echo ""
echo "👨‍💼 Creando Admin..."
ADMIN_RESPONSE=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Admin Test",
    "email": "admin@test.com",
    "password": "admin123",
    "rol": "admin"
  }')

echo "Admin Response: $ADMIN_RESPONSE"

# Crear Cliente
echo ""
echo "👤 Creando Cliente..."
CLIENTE_RESPONSE=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Cliente Test",
    "email": "cliente@test.com",
    "password": "cliente123",
    "rol": "cliente"
  }')

echo "Cliente Response: $CLIENTE_RESPONSE"

echo ""
echo "🎉 Script de semilla completado!"
echo ""
echo "📋 Credenciales creadas:"
echo "┌─────────────┬─────────────────────────┬──────────────────┬─────────────┐"
echo "│ Rol         │ Email                   │ Password         │ Descripción │"
echo "├─────────────┼─────────────────────────┼──────────────────┼─────────────┤"
echo "│ superadmin  │ superadmin@backend.com  │ SuperAdmin123!   │ Acceso total│"
echo "│ admin       │ admin@test.com          │ admin123         │ Gestión     │"
echo "│ cliente     │ cliente@test.com        │ cliente123       │ Solo lectura│"
echo "└─────────────┴─────────────────────────┴──────────────────┴─────────────┘"
echo ""
echo "🌐 Puedes iniciar sesión en: http://localhost:3000/login.html"