// test-server.js - Servidor para pruebas que usa BD de test
require('dotenv').config({ path: '.env.test' })

const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const app = express()

// Middlewares de seguridad
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      scriptSrcAttr: ["'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'"],
      fontSrc: ["'self'"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"]
    }
  }
}))

app.use(cors())
app.use(express.json())
app.use(express.static('public'))

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})
app.use(limiter)

// Configurar base de datos de test
const { connectDB } = require('./src/config/db')

// Solo conectar si no estamos en test (para evitar conflictos con jest)
if (process.env.NODE_ENV !== 'test') {
  connectDB()
}

// Rutas
const authRoutes = require('./src/routes/auth.routes')
const serviceRoutes = require('./src/routes/service.routes')
const userRoutes = require('./src/routes/user.routes')
const pagesRoutes = require('./src/routes/pages.routes')
const adminRoutes = require('./src/routes/admin.routes')

app.use('/api/auth', authRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/users', userRoutes)
app.use('/api/admin', adminRoutes)
app.use('/', pagesRoutes)

const PORT = process.env.PORT || 4001
app.listen(PORT, () => {
  console.log(`🧪 Servidor de TEST ejecutándose en http://localhost:${PORT}`)
  console.log(`📊 Usando base de datos: ${process.env.DB_NAME || 'test_backend_app'}`)
})

module.exports = app
