// src/config/db.js
const { Sequelize } = require('sequelize')

// Configuración de la base de datos MySQL
const sequelize = new Sequelize(
  process.env.DB_NAME || 'backend_app',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
)

const connectDB = async () => {
  try {
    await sequelize.authenticate()
    console.log('🟢 Conectado a MySQL')

    // Sincronizar modelos (crear tablas si no existen)
    await sequelize.sync({ alter: true })
    console.log('🟢 Modelos sincronizados con la base de datos')
  } catch (err) {
    console.error('🔴 Error al conectar a MySQL:', err.message)
    process.exit(1)
  }
}

module.exports = { connectDB, sequelize }
