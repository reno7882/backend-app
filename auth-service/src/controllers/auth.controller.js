// auth-service/src/controllers/auth.controller.js
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { validationResult } = require('express-validator')
const User = require('../models/User')

// Registrar usuario
exports.register = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const { username, email, password, role } = req.body // Cambiar nombres de campos

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({
      where: {
        [require('sequelize').Op.or]: [
          { email },
          { username } // Cambiar de 'nombre' a 'username'
        ]
      }
    })

    if (existingUser) {
      return res.status(400).json({ message: 'Usuario o email ya existe' })
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10)

    // Crear usuario
    const user = await User.create({
      username, // Cambiar de 'nombre' a 'username'
      email,
      password: hashedPassword,
      role: role || 'cliente' // Cambiar de 'rol' a 'role'
    })

    // Generar token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role }, // Cambiar 'rol' a 'role'
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    )

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      token,
      user: {
        id: user.id,
        username: user.username, // Cambiar de 'nombre' a 'username'
        email: user.email,
        role: user.role // Cambiar de 'rol' a 'role'
      }
    })
  } catch (error) {
    console.error('Error en registro:', error)
    res.status(500).json({ message: 'Error interno del servidor' })
  }
}

// Login de usuario
exports.login = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const { email, password } = req.body

    console.log('🔐 Petición de login recibida:', {
      email,
      timestamp: new Date().toISOString()
    })

    // Buscar usuario
    const user = await User.findOne({ where: { email } })
    if (!user) {
      console.log('❌ Usuario no encontrado:', email)
      return res.status(401).json({ message: 'Credenciales inválidas' })
    }

    // Verificar contraseña
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      console.log('❌ Contraseña incorrecta para:', email)
      return res.status(401).json({ message: 'Credenciales inválidas' })
    }

    // Generar token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role }, // Cambiar 'rol' a 'role'
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    )

    console.log('✅ Login exitoso para usuario:', email, 'rol:', user.role) // Cambiar 'rol' a 'role'

    res.json({
      message: 'Login exitoso',
      token,
      user: {
        id: user.id,
        username: user.username, // Cambiar de 'nombre' a 'username'
        email: user.email,
        role: user.role // Cambiar de 'rol' a 'role'
      }
    })
  } catch (error) {
    console.error('Error en login:', error)
    res.status(500).json({ message: 'Error interno del servidor' })
  }
}

// Verificar token
exports.verifyToken = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ message: 'Token no proporcionado' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findByPk(decoded.userId)

    if (!user) {
      return res.status(401).json({ message: 'Usuario no encontrado' })
    }

    res.json({
      valid: true,
      user: {
        id: user.id,
        username: user.username, // Cambiar de 'nombre' a 'username'
        email: user.email,
        role: user.role // Cambiar de 'rol' a 'role'
      }
    })
  } catch (error) {
    console.error('Error verificando token:', error)
    res.status(401).json({ message: 'Token inválido' })
  }
}
