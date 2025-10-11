// scripts/createSuperAdmin.js
require('dotenv').config()
const bcrypt = require('bcrypt')
const { connectDB, sequelize } = require('../src/config/db')
const User = require('../src/models/User')

async function main () {
  await connectDB()
  await sequelize.sync()

  const exists = await User.findOne({ where: { email: 'admin@ejemplo.com' } })
  if (exists) {
    console.log('❌ Ya existe un admin con ese correo')
    process.exit()
  }

  const hashedPassword = await bcrypt.hash('admin123', 10)
  await User.create({
    username: 'superadmin',
    email: 'admin@ejemplo.com',
    password: hashedPassword,
    role: 'superadmin'
  })
  console.log('✅ Superadmin creado con éxito')
  process.exit()
}

main()
