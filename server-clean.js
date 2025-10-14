// server.js - Sesión 4: Express + MySQL + Autenticación JWT - VERSIÓN LIMPIA
const express = require('express')
const path = require('path')
const cookieParser = require('cookie-parser')
const { connectDB } = require('./src/config/db')

// Importar modelos y establecer relaciones
// require('./src/models/index')

const app = express()
const PORT = 3001

// Middleware básico
app.use(express.json())
app.use(cookieParser())
app.use(express.static('public'))

// Función para iniciar el servidor
async function startServer () {
  try {
    // Conectar a la base de datos
    await connectDB()

    // Importar rutas DESPUÉS de la conexión DB
    // const authRoutes = require('./src/routes/auth.routes')
    // const { obtenerServicios, crearServicio, actualizarServicio, eliminarServicio } = require('./src/controllers/service.controller')
    // const { verificarToken, adminOSuperadmin } = require('./src/middlewares/auth.middleware')

    // ===== RUTAS DE PÁGINAS =====
    app.get('/', (req, res) => {
      res.sendFile(path.join(__dirname, 'public', 'index.html'))
    })

    app.get('/dashboard', (req, res) => {
      res.sendFile(path.join(__dirname, 'public', 'dashboard.html'))
    })

    app.get('/login', (req, res) => {
      res.sendFile(path.join(__dirname, 'public', 'login.html'))
    })

    app.get('/registro', (req, res) => {
      res.sendFile(path.join(__dirname, 'public', 'registro.html'))
    })

    // ===== RUTAS DE API =====
    // Autenticación
    // app.use('/api/auth', authRoutes)

    // Saludo
    app.get('/api/saludo', (req, res) => {
      res.json({
        mensaje: '¡Hola desde el servidor Node.js!',
        fecha: new Date().toLocaleString(),
        sesion: 4
      })
    })

    // Servicios públicos
    // app.get('/api/services/publicos', obtenerServicios)

    // Servicio por ID (público) - COMENTADO PARA DEBUGGING
    /*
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
            mensaje: 'Servicio no encontrado'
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
    */

    // Servicios privados (autenticados)
    // app.get('/api/services', verificarToken, obtenerServicios)

    // CRUD protegido
    // app.post('/api/services', verificarToken, adminOSuperadmin, crearServicio)
    // app.put('/api/services/:id', verificarToken, adminOSuperadmin, actualizarServicio)
    // app.delete('/api/services/:id', verificarToken, adminOSuperadmin, eliminarServicio)

    // 404 Handler
    app.use('*', (req, res) => {
      res.status(404).json({
        error: true,
        mensaje: 'Ruta no encontrada'
      })
    })

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log('🚀 ========================================')
      console.log('   SERVIDOR INICIADO - SESIÓN 4')
      console.log(`   Puerto: ${PORT}`)
      console.log(`   URL: http://localhost:${PORT}`)
      console.log('🚀 ========================================')
      console.log('')
      console.log('📄 Páginas disponibles:')
      console.log('   GET / (Home público)')
      console.log('   GET /login')
      console.log('   GET /registro')
      console.log('   GET /dashboard (privado)')
      console.log('')
      console.log('🌐 APIs Públicas:')
      console.log('   GET /api/saludo')
      console.log('   GET /api/services/publicos')
      console.log('   GET /api/services/:id')
      console.log('')
      console.log('🔐 APIs de Autenticación:')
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
    })
  } catch (error) {
    console.error('❌ Error al iniciar la aplicación:', error)
    process.exit(1)
  }
}

// Iniciar la aplicación
startServer()
