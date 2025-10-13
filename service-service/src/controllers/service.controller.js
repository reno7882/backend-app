// service-service/src/controllers/service.controller.js
const { validationResult } = require('express-validator')
const Service = require('../models/Service')

// Crear servicio
exports.createService = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const { nombre, description, price } = req.body // Cambiar nombres de campos

    const service = await Service.create({
      nombre,
      description, // Cambiar de 'descripcion' a 'description'
      price, // Cambiar de 'precio' a 'price'
      userId: req.user.id
    })

    res.status(201).json({
      message: 'Servicio creado exitosamente',
      service
    })
  } catch (error) {
    console.error('Error creando servicio:', error)
    res.status(500).json({ message: 'Error interno del servidor' })
  }
}

// Obtener todos los servicios públicos
exports.getAllServicesPublic = async (req, res) => {
  try {
    console.log('🔍 Obteniendo servicios públicos...')

    const services = await Service.findAll()

    console.log('✅ Servicios obtenidos:', services.length, 'registros')
    res.json(services)
  } catch (error) {
    console.error('❌ Error obteniendo servicios públicos:', error.message)
    res.status(500).json({ message: 'Error al obtener servicios' })
  }
}

// Obtener servicios filtrados por usuario (para administradores)
exports.getAllServices = async (req, res) => {
  try {
    let services

    if (req.user.role === 'superadmin') {
      // Superadmin ve todos los servicios
      services = await Service.findAll({
        order: [['createdAt', 'DESC']]
      })
    } else if (req.user.role === 'admin') {
      // Admin regular solo ve sus propios servicios
      services = await Service.findAll({
        where: { userId: req.user.id },
        order: [['createdAt', 'DESC']]
      })
    } else {
      return res.status(403).json({ message: 'Acceso denegado' })
    }

    res.json(services)
  } catch (error) {
    console.error('Error obteniendo servicios:', error)
    res.status(500).json({ message: 'Error al obtener servicios' })
  }
}

// Obtener servicio por ID
exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id)

    if (!service) {
      return res.status(404).json({ message: 'Servicio no encontrado' })
    }

    // Verificar permisos
    if (req.user.role !== 'superadmin' && service.userId !== req.user.id) {
      return res.status(403).json({ message: 'No tienes permiso para ver este servicio' })
    }

    res.json(service)
  } catch (error) {
    console.error('Error obteniendo servicio:', error)
    res.status(500).json({ message: 'Error al obtener el servicio' })
  }
}

// Actualizar servicio
exports.updateService = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const service = await Service.findByPk(req.params.id)

    if (!service) {
      return res.status(404).json({ message: 'Servicio no encontrado' })
    }

    // Verificar permisos
    if (req.user.role !== 'superadmin' && service.userId !== req.user.id) {
      return res.status(403).json({ message: 'No tienes permiso para modificar este servicio' })
    }

    const { nombre, description, price } = req.body // Cambiar nombres de campos
    const updateData = {
      nombre,
      description, // Cambiar de 'descripcion' a 'description'
      price // Cambiar de 'precio' a 'price'
    }

    await service.update(updateData)
    res.json(service)
  } catch (error) {
    console.error('Error actualizando servicio:', error)
    res.status(500).json({ message: 'Error al actualizar' })
  }
}

// Eliminar servicio
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id)

    if (!service) {
      return res.status(404).json({ message: 'Servicio no encontrado' })
    }

    // Verificar permisos
    if (req.user.role !== 'superadmin' && service.userId !== req.user.id) {
      return res.status(403).json({ message: 'No tienes permiso para eliminar este servicio' })
    }

    await service.destroy()
    res.json({ message: 'Servicio eliminado exitosamente' })
  } catch (error) {
    console.error('Error eliminando servicio:', error)
    res.status(500).json({ message: 'Error al eliminar' })
  }
}
