// service-service/src/app.js
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const { connectDB, sequelize } = require('./config/db')
const serviceRoutes = require('./routes/service.routes')

const app = express()
const PORT = process.env.PORT || 5000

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
      console.log('📋 Tablas de Service Service sincronizadas')
      // Solo insertar datos si la tabla está vacía
      const Service = require('./models/Service')
      Service.count().then(count => {
        if (count === 0) {
          console.log('📝 Insertando datos de ejemplo...')
          Service.bulkCreate([
            {
              nombre: 'Desarrollo Web',
              descripcion: 'Creación de sitios web responsivos y modernos',
              precio: 1500.00,
              userId: 1
            },
            {
              nombre: 'Consultoría IT',
              descripcion: 'Asesoría en tecnologías de la información',
              precio: 800.00,
              userId: 1
            },
            {
              nombre: 'Diseño UX/UI',
              descripcion: 'Diseño de interfaces de usuario intuitivas',
              precio: 1200.00,
              userId: 2
            }
          ]).then(() => {
            console.log('📦 Datos de ejemplo insertados')
          }).catch(err => {
            console.error('❌ Error insertando datos:', err)
          })
        } else {
          console.log('✅ Datos ya existen, no se insertan ejemplos')
        }
      })
    })
    .catch(err => {
      console.error('❌ Error sincronizando tablas:', err)
    })
}

// Rutas
app.use('/services', serviceRoutes)

// Endpoint de salud
app.get('/health', (req, res) => {
  res.status(200).json({
    service: 'service-service',
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    service: 'Service Service',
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
  console.log(`🚀 Service Service ejecutándose en puerto ${PORT}`)
})

module.exports = app
