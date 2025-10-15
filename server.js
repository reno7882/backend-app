// Servidor básico Express
const express = require('express')
const path = require('path')

const app = express()
const PORT = 3001

// Middleware para parsear JSON
app.use(express.json())

// Configurar archivos estáticos
app.use(express.static(path.join(__dirname, 'public')))

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

// Ruta de ejemplo API
app.get('/api/saludo', (req, res) => {
  res.json({
    mensaje: '¡Hola desde el servidor Node.js!',
    fecha: new Date().toLocaleString()
  })
})

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('¡Algo salió mal!')
})

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`)
})
