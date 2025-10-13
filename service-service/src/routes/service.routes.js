// service-service/src/routes/service.routes.js
const express = require('express')
const { body } = require('express-validator')
const serviceController = require('../controllers/service.controller')
const authMiddleware = require('../middlewares/auth')

const router = express.Router()

// Validaciones
const serviceValidation = [
  body('nombre')
    .isLength({ min: 1 })
    .withMessage('Nombre es requerido'),
  body('price') // Cambiar de 'precio' a 'price'
    .isNumeric()
    .withMessage('Precio debe ser un número')
]

// Rutas públicas (sin autenticación)
router.get('/public', serviceController.getAllServicesPublic)

// Rutas protegidas (requieren autenticación)
router.use(authMiddleware) // Aplicar middleware de auth a todas las rutas siguientes

router.post('/', serviceValidation, serviceController.createService)
router.get('/', serviceController.getAllServices)
router.get('/:id', serviceController.getServiceById)
router.put('/:id', serviceValidation, serviceController.updateService)
router.delete('/:id', serviceController.deleteService)

module.exports = router
