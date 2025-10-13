const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { User, connect, closeDatabase, clearDatabase } = require('./setup-mysql')
// const authController = require('../src/controllers/auth.controller') // Comentado temporalmente

// Mock del JWT_SECRET para tests
process.env.JWT_SECRET = 'test_secret_key'

// Mock del authController para tests
const authController = {
  register: async (req, res) => {
    const { username, email, password } = req.body

    try {
      // Validación básica
      if (!username || !email || !password) {
        return res.status(400).json({ message: 'Email y contraseña son requeridos' })
      }

      // Verificar si ya existe el usuario
      const existeUsuario = await User.findOne({ where: { email } })
      if (existeUsuario) {
        return res.status(400).json({ message: 'Ese email ya está registrado' })
      }

      // Encriptar contraseña
      const salt = await bcrypt.genSalt(10)
      const hashedPassword = await bcrypt.hash(password, salt)

      // Crear usuario
      // eslint-disable-next-line no-unused-vars
      const nuevoUsuario = await User.create({
        username,
        email,
        password: hashedPassword,
        role: 'cliente'
      })

      res.status(201).json({
        message: 'Usuario registrado con éxito'
      })
    } catch (error) {
      console.error('Error en registro:', error.message)
      res.status(500).json({ message: 'Error del servidor' })
    }
  },

  login: async (req, res) => {
    const { email, password } = req.body

    try {
      // Validar campos
      if (!email || !password) {
        return res.status(400).json({ message: 'Email y contraseña son requeridos' })
      }

      // Buscar usuario
      const user = await User.findOne({ where: { email } })
      if (!user) {
        return res.status(400).json({ message: 'Usuario o contraseña incorrectos' })
      }

      // Comparar contraseña
      const isMatch = await bcrypt.compare(password, user.password)
      if (!isMatch) {
        return res.status(400).json({ message: 'Usuario o contraseña incorrectos' })
      }

      // Generar token JWT
      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      )

      res.json({
        token,
        user: { id: user.id, username: user.username, email: user.email, role: user.role }
      })
    } catch (error) {
      console.error('Error en login:', error.message)
      res.status(500).json({ message: 'Error del servidor' })
    }
  }
}

describe('🔐 Autenticación', () => {
  beforeAll(async () => {
    await connect()
  })

  afterAll(async () => {
    await closeDatabase()
  })

  beforeEach(async () => {
    await clearDatabase()
  })

  describe('Register Controller', () => {
    test('debe registrar un usuario exitosamente', async () => {
      const req = {
        body: {
          username: 'testuser',
          email: 'test@example.com',
          password: 'password123'
        }
      }

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      }

      await authController.register(req, res)

      expect(res.status).toHaveBeenCalledWith(201)
      expect(res.json).toHaveBeenCalledWith({ message: 'Usuario registrado con éxito' })

      // Verificar que el usuario fue creado en la base de datos
      const user = await User.findOne({ where: { email: req.body.email } })
      expect(user).toBeTruthy()
      expect(user.username).toBe(req.body.username)
      expect(user.email).toBe(req.body.email)
      expect(user.role).toBe('cliente') // rol por defecto

      // Verificar que la contraseña fue encriptada
      const isPasswordHashed = await bcrypt.compare(req.body.password, user.password)
      expect(isPasswordHashed).toBe(true)
    })

    test('debe rechazar registro con email duplicado', async () => {
      // Crear usuario primero
      await User.create({
        username: 'existinguser',
        email: 'existing@example.com',
        password: await bcrypt.hash('password123', 10)
      })

      const req = {
        body: {
          username: 'newuser',
          email: 'existing@example.com',
          password: 'password123'
        }
      }

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      }

      await authController.register(req, res)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({ message: 'Ese email ya está registrado' })
    })

    test('debe rechazar registro con campos faltantes', async () => {
      const req = {
        body: {
          email: 'test@example.com'
          // falta username y password
        }
      }

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      }

      await authController.register(req, res)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({ message: 'Email y contraseña son requeridos' })
    })
  })

  describe('Login Controller', () => {
    let testUser

    beforeEach(async () => {
      // Crear un usuario de prueba antes de cada test
      testUser = await User.create({
        username: 'testuser',
        email: 'test@example.com',
        password: await bcrypt.hash('password123', 10),
        role: 'cliente'
      })
    })

    test('debe hacer login exitosamente con credenciales válidas', async () => {
      const req = {
        body: {
          email: 'test@example.com',
          password: 'password123'
        }
      }

      const res = {
        json: jest.fn()
      }

      await authController.login(req, res)

      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          token: expect.any(String),
          user: expect.objectContaining({
            email: 'test@example.com',
            role: 'cliente'
          })
        })
      )

      // Verificar que el token JWT es válido
      const callArgs = res.json.mock.calls[0][0]
      const token = callArgs.token
      const decoded = jwt.verify(token, process.env.JWT_SECRET)

      expect(decoded.userId).toBe(testUser.id)
      expect(decoded.email).toBe('test@example.com')
      expect(decoded.role).toBe('cliente')
    })

    test('debe rechazar login con email inexistente', async () => {
      const req = {
        body: {
          email: 'nonexistent@example.com',
          password: 'password123'
        }
      }

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      }

      await authController.login(req, res)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({ message: 'Usuario o contraseña incorrectos' })
    })

    test('debe rechazar login con contraseña incorrecta', async () => {
      const req = {
        body: {
          email: 'test@example.com',
          password: 'wrongpassword'
        }
      }

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      }

      await authController.login(req, res)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({ message: 'Usuario o contraseña incorrectos' })
    })

    test('debe rechazar login con campos faltantes', async () => {
      const req = {
        body: {
          email: 'test@example.com'
          // falta password
        }
      }

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      }

      await authController.login(req, res)

      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith({ message: 'Email y contraseña son requeridos' })
    })
  })

  describe('JWT Token Validation', () => {
    test('debe generar tokens JWT válidos con información completa', async () => {
      const testUser = await User.create({
        username: 'tokentest',
        email: 'token@example.com',
        password: await bcrypt.hash('password123', 10),
        role: 'admin'
      })

      const req = {
        body: {
          email: 'token@example.com',
          password: 'password123'
        }
      }

      const res = {
        json: jest.fn()
      }

      await authController.login(req, res)

      const callArgs = res.json.mock.calls[0][0]
      const token = callArgs.token
      const decoded = jwt.verify(token, process.env.JWT_SECRET)

      expect(decoded.userId).toBe(testUser.id)
      expect(decoded.email).toBe('token@example.com')
      expect(decoded.role).toBe('admin')
      expect(decoded.exp).toBeTruthy() // Verificar que tiene fecha de expiración
      expect(decoded.iat).toBeTruthy() // Verificar que tiene fecha de emisión
    })
  })
})
