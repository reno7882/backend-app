// scripts/checkData.js
const { sequelize } = require('../src/config/db')
const { User, Service } = require('../src/models')

const checkData = async () => {
    try {
        await sequelize.authenticate()
        console.log('🟢 Conectado a SQLite')

        // Verificar usuarios
        const users = await User.findAll()
        console.log('👥 Usuarios encontrados:', users.length)
        users.forEach(user => {
            console.log(`- ${user.username} (${user.email}) - Rol: ${user.role}`)
        })

        // Verificar servicios
        const services = await Service.findAll()
        console.log('🛠️ Servicios encontrados:', services.length)
        services.forEach(service => {
            console.log(`- ${service.nombre} - Precio: $${service.precio} - Creado por: ${service.creadoPor}`)
        })

        // Verificar servicios con relaciones
        const servicesWithCreator = await Service.findAll({
            include: [{
                model: User,
                as: 'creator',
                attributes: ['username', 'email']
            }]
        })
        console.log('🔗 Servicios con creador:', servicesWithCreator.length)
        servicesWithCreator.forEach(service => {
            console.log(`- ${service.nombre} - Creado por: ${service.creator ? service.creator.username : 'Sin creador'}`)
        })
    } catch (error) {
        console.error('❌ Error:', error.message)
    } finally {
        await sequelize.close()
        process.exit(0)
    }
}

checkData()
