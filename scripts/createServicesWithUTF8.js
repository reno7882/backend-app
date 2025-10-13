// scripts/createServicesWithUTF8.js
const axios = require('axios')

async function createServicesWithUTF8 () {
  try {
    console.log('🌱 Creando servicios con UTF-8...')

    // Primero hacer login para obtener token
    const loginResponse = await axios.post('http://localhost:4000/auth/login', {
      email: 'superadmin@microservices.com',
      password: 'SuperAdmin123!'
    })

    const token = loginResponse.data.token
    console.log('✅ Token obtenido')

    // Servicios con acentos y caracteres especiales
    const servicios = [
      {
        nombre: 'Desarrollo Web',
        description: 'Creación de sitios web modernos y responsivos',
        price: 1500.00
      },
      {
        nombre: 'Consultoría IT',
        description: 'Asesoramiento en tecnología y transformación digital',
        price: 800.00
      },
      {
        nombre: 'Diseño UX/UI',
        description: 'Diseño de interfaces de usuario e experiencias',
        price: 1200.00
      },
      {
        nombre: 'Marketing Digital',
        description: 'Estrategias de marketing en línea y publicidad',
        price: 950.00
      }
    ]

    // Crear cada servicio
    for (const servicio of servicios) {
      try {
        // eslint-disable-next-line no-unused-vars
        const response = await axios.post('http://localhost:5000/services', servicio, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json; charset=utf-8'
          }
        })
        console.log(`✅ Servicio creado: ${servicio.nombre}`)
      } catch (error) {
        console.error(`❌ Error creando ${servicio.nombre}:`, error.response?.data || error.message)
      }
    }

    // Verificar servicios creados
    const serviciosResponse = await axios.get('http://localhost:5000/services/public')
    console.log('\n📋 Servicios creados:')
    serviciosResponse.data.forEach(s => {
      console.log(`- ${s.nombre}: ${s.description} ($${s.price})`)
    })
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message)
  }
}

createServicesWithUTF8()
