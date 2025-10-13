// const Service = require('../models/Service')

// exports.createService = async (req, res) => {
//   try {
//     const service = new Service({
//       ...req.body,
//       createdBy: req.user.userId
//     })
//     const saved = await service.save()
//     res.status(201).json(saved)
//   } catch (err) {
//     res.status(500).json({ message: 'Error al crear el servicio' })
//   }
// }

// exports.getAllServices = async (req, res) => {
//   const services = await Service.find()
//   res.json(services)
// }

// exports.getServiceById = async (req, res) => {
//   const service = await Service.findById(req.params.id)
//   service
//     ? res.json(service)
//     : res.status(404).json({ message: 'Servicio no encontrado' })
// }

// exports.updateService = async (req, res) => {
//   try {
//     const updated = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true })
//     updated
//       ? res.json(updated)
//       : res.status(404).json({ message: 'Servicio no encontrado' })
//   } catch (err) {
//     res.status(500).json({ message: 'Error al actualizar' })
//   }
// }

// exports.deleteService = async (req, res) => {
//   try {
//     const deleted = await Service.findByIdAndDelete(req.params.id)
//     deleted
//       ? res.json({ message: 'Servicio eliminado' })
//       : res.status(404).json({ message: 'Servicio no encontrado' })
//   } catch (err) {
//     res.status(500).json({ message: 'Error al eliminar' })
//   }
// }

// division entre fases de desarrollo fase 7 --------------------

// const Service = require('../models/Service')

// exports.createService = async (req, res) => {
//   try {
//     const service = new Service({
//       ...req.body,
//       creadoPor: req.user.userId // ✅ corregido aquí
//     })
//     const saved = await service.save()
//     res.status(201).json(saved)
//   } catch (err) {
//     res.status(500).json({ message: 'Error al crear el servicio' })
//   }
// }

// exports.getAllServices = async (req, res) => {
//   try {
//     const services = await Service.find().populate('creadoPor', 'email role') // ✅ opcional pero útil
//     res.json(services)
//   } catch (err) {
//     res.status(500).json({ message: 'Error al obtener servicios' })
//   }
// }

// exports.getServiceById = async (req, res) => {
//   try {
//     const service = await Service.findById(req.params.id)
//     service
//       ? res.json(service)
//       : res.status(404).json({ message: 'Servicio no encontrado' })
//   } catch (err) {
//     res.status(500).json({ message: 'Error al obtener el servicio' })
//   }
// }

// exports.updateService = async (req, res) => {
//   try {
//     const updated = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true })
//     updated
//       ? res.json(updated)
//       : res.status(404).json({ message: 'Servicio no encontrado' })
//   } catch (err) {
//     res.status(500).json({ message: 'Error al actualizar' })
//   }
// }

// exports.deleteService = async (req, res) => {
//   try {
//     const deleted = await Service.findByIdAndDelete(req.params.id)
//     deleted
//       ? res.json({ message: 'Servicio eliminado' })
//       : res.status(404).json({ message: 'Servicio no encontrado' })
//   } catch (err) {
//     res.status(500).json({ message: 'Error al eliminar' })
//   }
// }

// division entre fases de desarrollo fase 8 VALIDACIONES --------------------
// const { validationResult } = require('express-validator')
// const Service = require('../models/Service')

// exports.createService = async (req, res) => {
//   // Validar errores de express-validator
//   const errors = validationResult(req)
//   if (!errors.isEmpty()) {
//     return res.status(400).json({ errors: errors.array() })
//   }

//   try {
//     const service = new Service({
//       ...req.body,
//       creadoPor: req.user.userId // 🟢 Campo correcto
//     })
//     const saved = await service.save()
//     res.status(201).json(saved)
//   } catch (err) {
//     res.status(500).json({ message: 'Error al crear el servicio' })
//   }
// }

// exports.getAllServices = async (req, res) => {
//   try {
//     const services = await Service.find().populate('creadoPor', 'email role') // ✅ opcional pero útil
//     res.json(services)
//   } catch (err) {
//     res.status(500).json({ message: 'Error al obtener servicios' })
//   }
// }

// exports.getServiceById = async (req, res) => {
//   try {
//     const service = await Service.findById(req.params.id)
//     service
//       ? res.json(service)
//       : res.status(404).json({ message: 'Servicio no encontrado' })
//   } catch (err) {
//     res.status(500).json({ message: 'Error al obtener el servicio' })
//   }
// }

// exports.updateService = async (req, res) => {
//   try {
//     const updated = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true })
//     updated
//       ? res.json(updated)
//       : res.status(404).json({ message: 'Servicio no encontrado' })
//   } catch (err) {
//     res.status(500).json({ message: 'Error al actualizar' })
//   }
// }

// exports.deleteService = async (req, res) => {
//   try {
//     const deleted = await Service.findByIdAndDelete(req.params.id)
//     deleted
//       ? res.json({ message: 'Servicio eliminado' })
//       : res.status(404).json({ message: 'Servicio no encontrado' })
//   } catch (err) {
//     res.status(500).json({ message: 'Error al eliminar' })
//   }
// }

// division entre fases de desarrollo fase 9 OWNER SHIP CONTROL --------------------

const { validationResult } = require('express-validator')
const Service = require('../models/Service')

exports.createService = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }

  try {
    const { nombre, descripcion, precio } = req.body

    const service = await Service.create({
      nombre,
      description: descripcion, // Mapear descripcion -> description
      price: precio, // Mapear precio -> price
      userId: req.user.userId // Usar userId en lugar de creadoPor
    })
    res.status(201).json(service)
  } catch (err) {
    console.error('Error al crear servicio:', err)
    res.status(500).json({ message: 'Error al crear el servicio' })
  }
}

exports.getAllServicesPublic = async (req, res) => {
  try {
    console.log('🔍 Intentando obtener servicios públicos...')

    // Vista pública: siempre mostrar todos los servicios
    const services = await Service.findAll()
    console.log('✅ Servicios obtenidos:', services.length, 'registros')

    // Si no hay servicios, devolver array vacío
    res.json(services || [])
  } catch (err) {
    console.error('❌ Error en getAllServicesPublic:', err.message)
    console.error('Stack trace:', err.stack)

    // En caso de error, devolver array vacío para evitar que el frontend falle
    res.json([])
  }
}

exports.getAllServices = async (req, res) => {
  try {
    let services
    // eslint-disable-next-line no-trailing-spaces

    // Filtrar según rol del usuario autenticado
    if (req.user.role === 'superadmin') {
      // Superadmin ve todos los servicios
      services = await Service.findAll()
    } else if (req.user.role === 'admin') {
      // Admin regular solo ve sus propios servicios
      services = await Service.findAll({
        where: { userId: req.user.userId }
      })
    } else {
      // Cliente u otro rol: no debería llegar aquí por los middlewares de autorización
      return res.status(403).json({ message: 'Acceso denegado' })
    }

    res.json(services)
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener servicios' })
  }
}

exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id)
    service
      ? res.json(service)
      : res.status(404).json({ message: 'Servicio no encontrado' })
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener el servicio' })
  }
}

exports.updateService = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }

  try {
    const service = await Service.findByPk(req.params.id)
    if (!service) {
      return res.status(404).json({ message: 'Servicio no encontrado' })
    }

    // 🛡️ Ownership check
    if (service.userId !== req.user.userId && req.user.role !== 'superadmin') {
      return res.status(403).json({ message: 'No tienes permiso para modificar este servicio' })
    }

    // Mapear campos del frontend al modelo de base de datos
    const { nombre, descripcion, precio } = req.body
    const updateData = {
      nombre,
      description: descripcion,
      price: precio
    }

    await service.update(updateData)
    res.json(service)
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar' })
  }
}

exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id)
    if (!service) {
      return res.status(404).json({ message: 'Servicio no encontrado' })
    }

    // 🛡️ Ownership check seguro
    if (service.userId !== req.user.userId && req.user.role !== 'superadmin') {
      return res.status(403).json({ message: 'No tienes permiso para eliminar este servicio' })
    }

    await service.destroy()
    res.json({ message: 'Servicio eliminado' })
  } catch (err) {
    console.error('Error en deleteService:', err) // para que puedas ver el error en consola
    res.status(500).json({ message: 'Error al eliminar' })
  }
}
