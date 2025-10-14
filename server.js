// Servidor básico para Sesión 1 - CRUD de servicios sin autenticación
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const { sequelize } = require('./src/config/db')
const Service = require('./src/models/Service')

const app = express()
const PORT = process.env.PORT || 3000

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.static('public'))

// Conexión a base de datos
sequelize.authenticate()
  .then(() => {
    console.log('🟢 Conectado a MySQL:', process.env.DB_NAME)
    return sequelize.sync()
  })
  .then(() => {
    console.log('📊 Base de datos sincronizada')
  })
  .catch(err => {
    console.error('❌ Error de conexión:', err)
  })

// Rutas básicas
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

// API CRUD básico para servicios
app.get('/api/services', async (req, res) => {
  try {
    const servicios = await Service.findAll({
      order: [['createdAt', 'DESC']]
    })
    res.json({
      error: false,
      datos: servicios
    })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).json({
      error: true,
      mensaje: 'Error al obtener servicios'
    })
  }
})

app.post('/api/services', async (req, res) => {
  try {
    const { nombre, descripcion, precio } = req.body
    
    if (!nombre || !precio) {
      return res.status(400).json({
        error: true,
        mensaje: 'Nombre y precio son obligatorios'
      })
    }

    const nuevoServicio = await Service.create({
      nombre,
      descripcion: descripcion || '',
      precio: parseFloat(precio)
    })

    res.status(201).json({
      error: false,
      mensaje: 'Servicio creado exitosamente',
      datos: nuevoServicio
    })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).json({
      error: true,
      mensaje: 'Error al crear servicio'
    })
  }
})

app.put('/api/services/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { nombre, descripcion, precio } = req.body

    const servicio = await Service.findByPk(id)
    if (!servicio) {
      return res.status(404).json({
        error: true,
        mensaje: 'Servicio no encontrado'
      })
    }

    await servicio.update({
      nombre: nombre || servicio.nombre,
      descripcion: descripcion || servicio.descripcion,
      precio: precio ? parseFloat(precio) : servicio.precio
    })

    res.json({
      error: false,
      mensaje: 'Servicio actualizado exitosamente',
      datos: servicio
    })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).json({
      error: true,
      mensaje: 'Error al actualizar servicio'
    })
  }
})

app.delete('/api/services/:id', async (req, res) => {
  try {
    const { id } = req.params

    const servicio = await Service.findByPk(id)
    if (!servicio) {
      return res.status(404).json({
        error: true,
        mensaje: 'Servicio no encontrado'
      })
    }

    await servicio.destroy()

    res.json({
      error: false,
      mensaje: 'Servicio eliminado exitosamente'
    })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).json({
      error: true,
      mensaje: 'Error al eliminar servicio'
    })
  }
})

app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`)
})
