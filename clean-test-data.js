require('dotenv').config()
const { connectDB } = require('./src/config/db')
const User = require('./src/models/User')
const Service = require('./src/models/Service')

async function cleanTestData () {
  await connectDB()

  console.log('🧹 Limpiando datos de prueba...')

  // Eliminar usuarios de prueba (mantener superadmin y tus usuarios reales)
  const testUsers = [
    'test@example.com',
    'test2@test.com',
    'login@example.com',
    'duplicado@example.com',
    'fallo@example.com'
  ]

  for (const email of testUsers) {
    const deleted = await User.destroy({ where: { email } })
    if (deleted) console.log(`❌ Eliminado usuario: ${email}`)
  }

  // Eliminar servicio de prueba
  const deletedServices = await Service.destroy({
    where: { nombre: 'Servicio Test' }
  })
  if (deletedServices) console.log(`❌ Eliminado ${deletedServices} servicio(s) de prueba`)

  console.log('✅ Limpieza completada')
  process.exit(0)
}

cleanTestData().catch(console.error)
