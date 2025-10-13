// scripts/createSuperAdminMicroservices.js
const fetch = require('node-fetch')

async function createSuperAdmin () {
  console.log('🌱 Creando SuperAdmin para microservicios...')

  const superAdminData = {
    username: 'Super Admin', // Cambiar de 'nombre' a 'username'
    email: 'superadmin@microservices.com', // Email diferente para evitar conflictos
    password: 'SuperAdmin123!',
    role: 'superadmin' // Cambiar de 'rol' a 'role'
  }

  try {
    // Usar la API del microservicio de autenticación
    const response = await fetch('http://localhost:4000/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(superAdminData)
    })

    const result = await response.json()

    if (response.ok) {
      console.log('✅ SuperAdmin creado exitosamente')
      console.log(`📧 Email: ${superAdminData.email}`)
      console.log(`🔑 Password: ${superAdminData.password}`)
      console.log(`👤 Username: ${superAdminData.username}`)
      console.log(`🎯 Role: ${superAdminData.role}`)
      console.log(`🎯 Token: ${result.token}`)
      console.log('\n🌐 Puedes iniciar sesión en: http://localhost:3000/login.html')
    } else {
      console.log('❌ Error al crear SuperAdmin:', result.message)

      // Si el usuario ya existe, intentar login con diferentes contraseñas
      if (result.message && result.message.includes('ya existe')) {
        console.log('\n🔄 Intentando hacer login con credenciales existentes...')

        const possiblePasswords = [
          'SuperAdmin123!', // Nueva contraseña
          'superadmin123', // Posible contraseña anterior
          'admin123', // Contraseña simple
          'superadmin', // Muy simple
          '123456' // Por defecto
        ]

        let loginSuccessful = false

        for (const password of possiblePasswords) {
          console.log(`  Probando password: ${password}`)

          const loginResponse = await fetch('http://localhost:4000/auth/login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              email: superAdminData.email,
              password
            })
          })

          const loginResult = await loginResponse.json()

          if (loginResponse.ok) {
            console.log('✅ Login exitoso con SuperAdmin existente')
            console.log(`📧 Email: ${superAdminData.email}`)
            console.log(`🔑 Password: ${password}`)
            console.log(`🎯 Token: ${loginResult.token}`)
            loginSuccessful = true
            break
          }
        }

        if (!loginSuccessful) {
          console.log('❌ No se pudo hacer login con ninguna contraseña común')
          console.log('💡 El SuperAdmin existe pero con una contraseña diferente')
        }
      }
    }
  } catch (error) {
    console.error('❌ Error de conexión:', error.message)
    console.log('\n🔧 Verifica que los microservicios estén corriendo:')
    console.log('   docker-compose -f docker-compose.microservices.yml ps')
  }
}

// También crear un admin regular para pruebas
async function createAdmin () {
  console.log('\n🌱 Creando Admin regular para pruebas...')

  const adminData = {
    nombre: 'Admin Test',
    email: 'admin@test.com',
    password: 'admin123',
    rol: 'admin'
  }

  try {
    const response = await fetch('http://localhost:4000/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(adminData)
    })

    const result = await response.json()

    if (response.ok) {
      console.log('✅ Admin creado exitosamente')
      console.log(`📧 Email: ${adminData.email}`)
      console.log(`🔑 Password: ${adminData.password}`)
      console.log(`👤 Rol: ${adminData.rol}`)
    } else {
      console.log('ℹ️ Admin ya existe o error:', result.message)
    }
  } catch (error) {
    console.error('❌ Error creando admin:', error.message)
  }
}

// Crear un cliente para pruebas
async function createCliente () {
  console.log('\n🌱 Creando Cliente para pruebas...')

  const clienteData = {
    nombre: 'Cliente Test',
    email: 'cliente@test.com',
    password: 'cliente123',
    rol: 'cliente'
  }

  try {
    const response = await fetch('http://localhost:4000/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(clienteData)
    })

    const result = await response.json()

    if (response.ok) {
      console.log('✅ Cliente creado exitosamente')
      console.log(`📧 Email: ${clienteData.email}`)
      console.log(`🔑 Password: ${clienteData.password}`)
      console.log(`👤 Rol: ${clienteData.rol}`)
    } else {
      console.log('ℹ️ Cliente ya existe o error:', result.message)
    }
  } catch (error) {
    console.error('❌ Error creando cliente:', error.message)
  }
}

async function main () {
  console.log('🚀 Inicializando usuarios de semilla para microservicios...\n')

  // Esperar un poco para asegurar que los servicios estén listos
  console.log('⏳ Esperando que los microservicios estén listos...')
  await new Promise(resolve => setTimeout(resolve, 2000))

  await createSuperAdmin()
  await createAdmin()
  await createCliente()

  console.log('\n🎉 Script de semilla completado!')
  console.log('\n📋 Credenciales creadas:')
  console.log('┌─────────────┬─────────────────────┬──────────────────┬─────────────┐')
  console.log('│ Rol         │ Email               │ Password         │ Descripción │')
  console.log('├─────────────┼─────────────────────┼──────────────────┼─────────────┤')
  console.log('│ superadmin  │ superadmin@microservices.com │ SuperAdmin123!   │ Acceso total│')
  console.log('│ admin       │ admin@test.com      │ admin123         │ Gestión     │')
  console.log('│ cliente     │ cliente@test.com    │ cliente123       │ Solo lectura│')
  console.log('└─────────────┴─────────────────────┴──────────────────┴─────────────┘')
}

// Verificar si node-fetch está disponible
if (typeof fetch === 'undefined') {
  console.log('❌ node-fetch no está disponible. Instalando...')
  console.log('Ejecuta: npm install node-fetch@2')
  process.exit(1)
}

main().catch(console.error)
