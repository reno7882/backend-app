// service-service/src/middlewares/auth.js
const axios = require('axios')

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization

    if (!token) {
      return res.status(401).json({ message: 'Token no proporcionado' })
    }

    // Verificar token con el auth-service
    // Usar localhost para comunicación externa o el hostname del contenedor para interna
    const authServiceUrl = process.env.AUTH_SERVICE_URL || 'http://localhost:4000'
    console.log('🔍 Verificando token con:', `${authServiceUrl}/auth/verify`)

    const response = await axios.get(`${authServiceUrl}/auth/verify`, {
      headers: { authorization: token }
    })

    console.log('✅ Respuesta del auth-service:', response.data)

    if (response.data.valid) {
      req.user = response.data.user
      console.log('👤 Usuario verificado:', req.user)
      next()
    } else {
      return res.status(401).json({ message: 'Token inválido' })
    }
  } catch (error) {
    console.error('Error verificando token:', error.message)
    return res.status(401).json({ message: 'Error de autenticación' })
  }
}

module.exports = authMiddleware
