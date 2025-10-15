// Servidor básico Express
const express = require('express')
const path = require('path')

const app = express()
const PORT = 3001

// Middleware para parsear JSON y servir archivos estáticos
app.use(express.json())
app.use(express.static('public'))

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

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`)
})
