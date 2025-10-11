// scripts/createServices.js
const { sequelize } = require('../src/config/db')
const { User, Service } = require('../src/models')

const createServices = async () => {
    try {
        await sequelize.authenticate()
        console.log('🟢 Conectado a SQLite')

        // Buscar usuarios existentes
        const admin = await User.findOne({ where: { role: 'admin' } })
        const cliente = await User.findOne({ where: { role: 'cliente' } })

        if (!admin || !cliente) {
            console.log('❌ No se encontraron usuarios admin o cliente')
            return
        }

        console.log('👤 Admin encontrado:', admin.username)
        console.log('👤 Cliente encontrado:', cliente.username)

        // Crear servicios
        const service1 = await Service.create({
            nombre: 'Servicio de Consultoría',
            descripcion: 'Consultoría especializada en desarrollo web',
            precio: 150.00,
            creadoPor: admin.id
        })
        console.log('✅ Servicio creado:', service1.nombre)

        const service2 = await Service.create({
            nombre: 'Desarrollo de Aplicaciones',
            descripcion: 'Desarrollo de aplicaciones web y móviles',
            precio: 500.00,
            creadoPor: admin.id
        })
        console.log('✅ Servicio creado:', service2.nombre)

        const service3 = await Service.create({
            nombre: 'Mantenimiento de Sistemas',
            descripcion: 'Mantenimiento y soporte técnico',
            precio: 200.00,
            creadoPor: cliente.id
        })
        console.log('✅ Servicio creado:', service3.nombre)

        console.log('🎉 Servicios creados exitosamente!')

    } catch (error) {
        console.error('❌ Error:', error.message)
    } finally {
        await sequelize.close()
        process.exit(0)
    }
}

createServices()
