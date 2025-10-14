// Servidor de prueba para detectar errores
const express = require('express')
const authRoutes = require('./src/routes/auth.routes')
const app = express()
const PORT = 3001

app.use(express.json())

// Rutas de autenticación
app.use('/api/auth', authRoutes)

// Ruta básica de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor funcionando' })
})

app.listen(PORT, () => {
  console.log(`Servidor de prueba corriendo en http://localhost:${PORT}`)
})
