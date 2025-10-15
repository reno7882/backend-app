// server.js - Sesión 4: Express + MySQL + Autenticación JWT
const express = require('express')
const path = require('path')
const cookieParser = require('cookie-parser')
const { connectDB } = require('./src/config/db')

// Importar modelos y establecer relaciones
require('./src/models/index')

// Importar rutas
const authRoutes = require('./src/routes/auth.routes')

// Importar controladores
const { obtenerServicios, crearServicio, actualizarServicio, eliminarServicio } = require('./src/controllers/service.controller')

// Importar middlewares
const { verificarToken, adminOSuperadmin } = require('./src/middlewares/auth.middleware')

const app = express()
const PORT = 3001

// Middleware para parsear JSON
app.use(express.json())
app.use(cookieParser()) // Para manejar cookies
// Middleware para servir archivos estáticos
app.use(express.static('public'))

// Rutas de autenticación
app.use('/api/auth', authRoutes)

// Ruta básica - Home público
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

// Ruta para dashboard (requiere autenticación)
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'))
})

// Ruta para login
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'))
})

// Ruta para registro
app.get('/registro', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'registro.html'))
})

// API de saludo (pública)
app.get('/api/saludo', (req, res) => {
  res.json({
    mensaje: '¡Hola desde el servidor Node.js!',
    fecha: new Date().toLocaleString(),
    sesion: 4
  })
})

// API de servicios públicos (sin autenticación) - para home
app.get('/api/services/publicos', obtenerServicios)

// API adicional: obtener un servicio por ID (público) - DEBE IR ANTES que /api/services
app.get('/api/services/:id', async (req, res) => {
  try {
    const Service = require('./src/models/Service')
    const User = require('./src/models/User')

    const id = parseInt(req.params.id)
    const servicio = await Service.findByPk(id, {
      include: [{
        model: User,
        as: 'usuario',
        attributes: ['id', 'nombre', 'rol']
      }]
    })

    if (servicio) {
      res.json({
        error: false,
        mensaje: 'Servicio encontrado',
        datos: servicio
      })
    } else {
      res.status(404).json({
        error: true,
        mensaje: 'Servicio no encontrado',
        id
      })
    }
  } catch (error) {
    res.status(500).json({
      error: true,
      mensaje: 'Error al buscar servicio',
      detalles: error.message
    })
  }
})

// API de servicios privados (con autenticación) - para dashboard
app.get('/api/services', verificarToken, obtenerServicios)

// APIs protegidas para CRUD (solo admin y superadmin)
app.post('/api/services', verificarToken, adminOSuperadmin, crearServicio)
app.put('/api/services/:id', verificarToken, adminOSuperadmin, actualizarServicio)
app.delete('/api/services/:id', verificarToken, adminOSuperadmin, eliminarServicio)

// Middleware para manejar errores 404
app.use('*', (req, res) => {
  res.status(404).json({
    error: true,
    mensaje: 'Ruta no encontrada'
  })
})

// Función principal para inicializar la aplicación
async function startServer () {
  try {
    // Primero conectar a la base de datos
    await connectDB()

    // Luego iniciar el servidor
    app.listen(PORT, () => {
      console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`)
      console.log('📚 Sesión 4: Autenticación JWT + Autorización')
      console.log(`📄 Home público: http://localhost:${PORT}`)
      console.log(`🔐 Login: http://localhost:${PORT}/login`)
      console.log(`� Registro: http://localhost:${PORT}/registro`)
      console.log(`🏠 Dashboard: http://localhost:${PORT}/dashboard`)
      console.log('')
      console.log('🌐 APIs Públicas:')
      console.log('   GET /api/saludo')
      console.log('   GET /api/services/publicos')
      console.log('   GET /api/services/:id')
      console.log('')
      console.log('� APIs de Autenticación:')
      console.log('   POST /api/auth/registro')
      console.log('   POST /api/auth/login')
      console.log('   GET /api/auth/perfil (requiere token)')
      console.log('   POST /api/auth/crear-usuario (solo superadmin)')
      console.log('')
      console.log('🛡️ APIs Protegidas (Admin/Superadmin):')
      console.log('   GET /api/services (con permisos por rol)')
      console.log('   POST /api/services (crear)')
      console.log('   PUT /api/services/:id (actualizar)')
      console.log('   DELETE /api/services/:id (eliminar)')
      console.log('')
      console.log('👥 Roles del sistema:')
      console.log('   • superadmin: Acceso total')
      console.log('   • admin: Solo sus servicios')
      console.log('   • cliente: Solo lectura')
    })
  } catch (error) {
    console.error('❌ Error al iniciar la aplicación:', error)
    process.exit(1)
  }
}

// Iniciar la aplicación
startServer()
