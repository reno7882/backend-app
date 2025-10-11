// scripts/testFrontend.js
const fetch = require('node-fetch')

const testFrontend = async () => {
    try {
        console.log('🧪 Probando funcionalidad del frontend...')

        // 1. Probar login
        console.log('1️⃣ Probando login...')
        const loginResponse = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@example.com',
                password: 'admin123'
            })
        })

        if (!loginResponse.ok) {
            throw new Error('Login falló')
        }

        const loginData = await loginResponse.json()
        console.log('✅ Login exitoso')
        console.log('👤 Usuario:', loginData.user.username)
        console.log('🔑 Token obtenido')

        // 2. Probar obtener servicios
        console.log('2️⃣ Probando obtener servicios...')
        const servicesResponse = await fetch('http://localhost:3000/api/services', {
            headers: { Authorization: `Bearer ${loginData.token}` }
        })

        if (!servicesResponse.ok) {
            throw new Error('Error al obtener servicios')
        }

        const services = await servicesResponse.json()
        console.log('✅ Servicios obtenidos:', services.length)

        services.forEach((service, index) => {
            console.log(`   ${index + 1}. ${service.nombre} - $${service.precio}`)
        })

        console.log('🎉 ¡Todo está funcionando correctamente!')
        console.log('📝 Instrucciones:')
        console.log('   1. Abre http://localhost:3000 en tu navegador')
        console.log('   2. Haz login con: admin@example.com / admin123')
        console.log('   3. Deberías ver los servicios en la tabla')

    } catch (error) {
        console.error('❌ Error:', error.message)
    }
}

testFrontend()
