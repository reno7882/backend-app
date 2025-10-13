// Script para verificar la estructura de la base de datos
require('dotenv').config()
const { connectDB } = require('./src/config/db')

async function checkDatabaseStructure () {
  try {
    console.log('🔄 Conectando a la base de datos...')
    await connectDB()

    const { sequelize } = require('./src/config/db')

    // Verificar si la tabla services existe y su estructura
    const [results] = await sequelize.query("SHOW TABLES LIKE 'services'")

    if (results.length > 0) {
      console.log('✅ Tabla services encontrada')

      // Mostrar estructura de la tabla
      const [columns] = await sequelize.query('DESCRIBE services')
      console.log('\n📋 Estructura de la tabla services:')
      columns.forEach(col => {
        console.log(`- ${col.Field} (${col.Type}) ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'}`)
      })

      // Mostrar datos existentes
      const [data] = await sequelize.query('SELECT * FROM services LIMIT 5')
      console.log('\n📊 Datos existentes (primeros 5):')
      console.log(data)
    } else {
      console.log('❌ Tabla services no encontrada')
    }
  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    process.exit(0)
  }
}

checkDatabaseStructure()
