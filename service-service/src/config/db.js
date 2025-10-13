// service-service/src/config/db.js
const { Sequelize } = require('sequelize')

// Configuración de la base de datos
const sequelize = new Sequelize(
  process.env.DB_NAME || process.env.MYSQL_DATABASE || 'mysql_app',
  process.env.DB_USER || process.env.MYSQL_USER || 'root',
  process.env.DB_PASSWORD || process.env.MYSQL_PASSWORD || '@Tecmilenio2025',
  {
    host: process.env.DB_HOST || process.env.MYSQL_HOST || 'localhost',
    port: process.env.DB_PORT || process.env.MYSQL_PORT || 3306,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    dialectOptions: {
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci'
    },
    define: {
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci'
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
)

// Función para conectar a la base de datos
const connectDB = async () => {
  try {
    await sequelize.authenticate()
    console.log('🟢 Service Service conectado a MySQL:', process.env.DB_NAME || process.env.MYSQL_DATABASE)
  } catch (error) {
    console.error('❌ Error conectando a MySQL:', error.message)
    process.exit(1)
  }
}

module.exports = {
  sequelize,
  connectDB
}
