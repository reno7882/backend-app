// auth-service/src/routes/auth.routes.js
const express = require('express')
const { body } = require('express-validator')
const authController = require('../controllers/auth.controller')

const router = express.Router()

// Validaciones
const registerValidation = [
  body('username') // Cambiar de 'nombre' a 'username'
    .isLength({ min: 3 })
    .withMessage('Username debe tener al menos 3 caracteres'),
  body('email')
    .isEmail()
    .withMessage('Email debe ser válido'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password debe tener al menos 6 caracteres')
]

const loginValidation = [
  body('email')
    .isEmail()
    .withMessage('Email debe ser válido'),
  body('password')
    .notEmpty()
    .withMessage('Password es requerido')
]

// Rutas
router.post('/register', registerValidation, authController.register)
router.post('/login', loginValidation, authController.login)
router.get('/verify', authController.verifyToken)

module.exports = router
