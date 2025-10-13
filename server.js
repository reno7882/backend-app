// server.js - Web Server para servir el frontend de microservicios
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()
const PORT = process.env.WEB_PORT || 3000

// Middlewares
app.use(cors())
app.use(express.static('public'))

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

// Rutas para las páginas
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'))
})

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'))
})

app.get('/registro', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'registro.html'))
})

// Manejar rutas no encontradas
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.listen(PORT, () => {
  console.log(`🌐 Servidor web ejecutándose en http://localhost:${PORT}`)
  console.log('📋 Servicios disponibles:')
  console.log(`   - Auth Service: ${process.env.AUTH_SERVICE_URL || 'http://localhost:4000'}`)
  console.log(`   - Service Service: ${process.env.SERVICE_SERVICE_URL || 'http://localhost:5000'}`)
})
