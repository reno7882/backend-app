// src/config/db.js

const { Sequelize } = require('sequelize')

// Configuración según el entorno
const dbConfig = {
  database: process.env.DB_NAME || process.env.MYSQL_DATABASE,
  username: process.env.DB_USER || process.env.MYSQL_USER,
  password: process.env.DB_PASSWORD || process.env.MYSQL_PASSWORD,
  host: process.env.DB_HOST || process.env.MYSQL_HOST || 'localhost',
  dialect: 'mysql',
  logging: false
}

// Crear la conexión siempre, excepto para jest que maneja su propia conexión
const sequelize = process.env.NODE_ENV === 'test' && process.env.JEST_WORKER_ID
  ? null
  : new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, {
    host: dbConfig.host,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging
  })

const connectDB = async () => {
  // Si estamos en jest, no conectar (jest maneja su propia conexión)
  if (process.env.NODE_ENV === 'test' && process.env.JEST_WORKER_ID) {
    return
  }

  try {
    await sequelize.authenticate()
    console.log(`🟢 Conectado a MySQL: ${dbConfig.database}`)
  } catch (err) {
    console.error('🔴 Error al conectar a MySQL:', err.message)
    process.exit(1)
  }
}

module.exports = { connectDB, sequelize }
