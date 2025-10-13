// auth-service/src/app.js
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const { connectDB, sequelize } = require('./config/db')
const authRoutes = require('./routes/auth.routes')

const app = express()
const PORT = process.env.PORT || 4000

// Configuración de encoding UTF-8
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Configurar charset UTF-8
app.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  next()
})

// Middlewares de seguridad
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // límite de requests
  message: 'Demasiadas solicitudes desde esta IP'
})

app.use(helmet())
app.use(cors())
app.use(limiter)
app.use(express.json())

// Conectar a la base de datos
connectDB()

// Sincronizar modelos (crear tablas si no existen)
if (process.env.NODE_ENV !== 'test') {
  sequelize.sync()
    .then(() => {
      console.log('📋 Tablas de Auth Service sincronizadas')
    })
    .catch(err => {
      console.error('❌ Error sincronizando tablas:', err)
    })
}

// Rutas
app.use('/auth', authRoutes)

// Endpoint de salud
app.get('/health', (req, res) => {
  res.status(200).json({
    service: 'auth-service',
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    service: 'Auth Service',
    version: '1.0.0',
    status: 'Running'
  })
})

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error global:', err)
  res.status(500).json({ message: 'Error interno del servidor' })
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Auth Service ejecutándose en puerto ${PORT}`)
})

module.exports = app
