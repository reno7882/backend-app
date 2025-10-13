// Script para crear servicios de prueba
require('dotenv').config()

const { connectDB } = require('./src/config/db')
const User = require('./src/models/User')
const Service = require('./src/models/Service')

async function createSampleData () {
  try {
    console.log('🔄 Conectando a la base de datos...')
    await connectDB()

    // Sincronizar los modelos (recrear las tablas)
    const { sequelize } = require('./src/config/db')
    if (sequelize) {
      console.log('🔄 Recreando tablas desde cero...')
      await sequelize.sync({ force: true }) // force: true elimina y recrea las tablas
      console.log('✅ Tablas recreadas')
    }

    // Crear un usuario admin si no existe
    let adminUser = await User.findOne({ where: { email: 'admin@test.com' } })

    if (!adminUser) {
      const bcrypt = require('bcrypt')
      const hashedPassword = await bcrypt.hash('admin123', 10)

      adminUser = await User.create({
        username: 'admin',
        email: 'admin@test.com',
        password: hashedPassword,
        role: 'admin'
      })
      console.log('✅ Usuario admin creado')
    }

    // Verificar si ya hay servicios
    const existingServices = await Service.findAll()
    if (existingServices.length > 0) {
      console.log('ℹ️ Ya existen servicios en la base de datos:', existingServices.length)
      return
    }

    // Crear servicios de prueba
    const sampleServices = [
      {
        nombre: 'Desarrollo Web',
        description: 'Creación de sitios web modernos y responsivos',
        price: 2500.00,
        userId: adminUser.id
      },
      {
        nombre: 'Diseño Gráfico',
        description: 'Diseño de logos, flyers y material publicitario',
        price: 800.00,
        userId: adminUser.id
      },
      {
        nombre: 'Consultoría IT',
        description: 'Asesoría en tecnologías de la información',
        price: 1200.00,
        userId: adminUser.id
      },
      {
        nombre: 'Marketing Digital',
        description: 'Estrategias de marketing en redes sociales',
        price: 1800.00,
        userId: adminUser.id
      }
    ]

    for (const serviceData of sampleServices) {
      await Service.create(serviceData)
      console.log(`✅ Servicio creado: ${serviceData.nombre}`)
    }

    console.log('🎉 Datos de prueba creados exitosamente')
  } catch (error) {
    console.error('❌ Error creando datos de prueba:', error)
  } finally {
    process.exit(0)
  }
}

createSampleData()
