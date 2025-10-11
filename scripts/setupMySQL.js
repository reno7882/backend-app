// scripts/setupMySQL.js
const { sequelize } = require('../src/config/db')
const { User, Service } = require('../src/models')
const bcrypt = require('bcrypt')

const setupMySQL = async () => {
    try {
        console.log('🔄 Configurando base de datos MySQL...')

        // Sincronizar modelos (crear tablas)
        await sequelize.sync({ force: true })
        console.log('✅ Tablas creadas en MySQL')

        // Crear super admin
        const hashedPassword = await bcrypt.hash('admin123', 10)
        const superAdmin = await User.create({
            username: 'superadmin',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'superadmin'
        })
        console.log('✅ Super admin creado:', superAdmin.email)

        // Crear admin
        const admin = await User.create({
            username: 'admin',
            email: 'admin@test.com',
            password: await bcrypt.hash('admin123', 10),
            role: 'admin'
        })

        // Crear cliente
        const cliente = await User.create({
            username: 'cliente1',
            email: 'cliente@test.com',
            password: await bcrypt.hash('cliente123', 10),
            role: 'cliente'
        })

        // Crear servicios
        await Service.create({
            nombre: 'Servicio de Consultoría',
            descripcion: 'Consultoría especializada en desarrollo web',
            precio: 150.00,
            creadoPor: admin.id
        })

        await Service.create({
            nombre: 'Desarrollo de Aplicaciones',
            descripcion: 'Desarrollo de aplicaciones web y móviles',
            precio: 500.00,
            creadoPor: admin.id
        })

        await Service.create({
            nombre: 'Mantenimiento de Sistemas',
            descripcion: 'Mantenimiento y soporte técnico',
            precio: 200.00,
            creadoPor: cliente.id
        })

        console.log('✅ Datos de ejemplo creados en MySQL')
        console.log('🎉 Base de datos MySQL configurada exitosamente!')
        console.log('📊 Ahora puedes ver la base de datos en MySQL Workbench')
        console.log('   - Base de datos: backend_app')
        console.log('   - Tablas: users, services')

    } catch (error) {
        console.error('❌ Error configurando MySQL:', error.message)
        console.log('💡 Asegúrate de que MySQL esté ejecutándose')
        console.log('💡 Verifica las credenciales en las variables de entorno')
    } finally {
        await sequelize.close()
        process.exit(0)
    }
}

setupMySQL()
