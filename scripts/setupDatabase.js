// scripts/setupDatabase.js
const { sequelize } = require('../src/config/db')
const { User, Service } = require('../src/models')
const bcrypt = require('bcrypt')

const setupDatabase = async () => {
    try {
        console.log('🔄 Iniciando configuración de base de datos...')

        // Sincronizar modelos (crear tablas)
        await sequelize.sync({ force: true })
        console.log('✅ Tablas creadas exitosamente')

        // Crear super admin por defecto
        const hashedPassword = await bcrypt.hash('admin123', 10)
        const superAdmin = await User.create({
            username: 'superadmin',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'superadmin'
        })
        console.log('✅ Super admin creado:', superAdmin.email)

        // Crear algunos datos de ejemplo
        const admin = await User.create({
            username: 'admin',
            email: 'admin@test.com',
            password: await bcrypt.hash('admin123', 10),
            role: 'admin'
        })

        const cliente = await User.create({
            username: 'cliente1',
            email: 'cliente@test.com',
            password: await bcrypt.hash('cliente123', 10),
            role: 'cliente'
        })

        // Crear algunos servicios de ejemplo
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

        console.log('✅ Datos de ejemplo creados')
        console.log('🎉 Base de datos configurada exitosamente!')

    } catch (error) {
        console.error('❌ Error configurando la base de datos:', error)
    } finally {
        await sequelize.close()
        process.exit(0)
    }
}

setupDatabase()
