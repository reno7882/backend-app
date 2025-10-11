// scripts/createSuperAdmin.js
require('dotenv').config()
const { sequelize } = require('../src/config/db')
const { User } = require('../src/models')
const bcrypt = require('bcrypt')

const createSuperAdmin = async () => {
  try {
    await sequelize.authenticate()
    console.log('🟢 Conectado a MySQL')

    const exists = await User.findOne({ where: { email: 'admin@ejemplo.com' } })
    if (exists) {
      console.log('❌ Ya existe un admin con ese correo')
      process.exit()
    }

    const hashedPassword = await bcrypt.hash('admin123', 10)
    const admin = await User.create({
      username: 'superadmin',
      email: 'admin@ejemplo.com',
      password: hashedPassword,
      role: 'superadmin'
    })

    console.log('✅ Superadmin creado con éxito')
    console.log('📧 Email:', admin.email)
    console.log('🔑 Password: admin123')
  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    await sequelize.close()
    process.exit()
  }
}

createSuperAdmin()
