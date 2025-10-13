require('dotenv').config()
const { connectDB, sequelize } = require('./src/config/db')
const User = require('./src/models/User')
const Service = require('./src/models/Service')

async function checkData () {
  await connectDB()
  const users = await User.findAll()
  const services = await Service.findAll()

  console.log('👥 Usuarios en BD real:')
  users.forEach(u => console.log(`- ${u.username} (${u.email}) - ${u.role}`))

  console.log('\n🛠️ Servicios en BD real:')
  services.forEach(s => console.log(`- ${s.nombre} - $${s.precio} (creado por: ${s.creadoPor})`))

  process.exit(0)
}

checkData().catch(console.error)
