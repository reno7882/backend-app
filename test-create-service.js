// Script para probar la creación de servicios
require('dotenv').config()
const jwt = require('jsonwebtoken')

// Crear un token válido para el superadmin
const token = jwt.sign(
  { userId: 2, role: 'superadmin', email: 'admin@ejemplo.com' },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
)

console.log('Token generado:', token)

// Ahora probamos la API
const testService = async () => {
  try {
    const response = await fetch('http://localhost:4000/api/services', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        nombre: 'Servicio de prueba',
        descripcion: 'Descripción de prueba desde script',
        precio: 750
      })
    })

    const result = await response.json()
    console.log('Status:', response.status)
    console.log('Response:', result)
  } catch (error) {
    console.error('Error:', error)
  }
}

testService()
