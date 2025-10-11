// src/config/db.js

const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(
  process.env.MYSQL_DATABASE,
  process.env.MYSQL_USER,
  process.env.MYSQL_PASSWORD,
  {
    host: process.env.MYSQL_HOST || 'localhost',
    dialect: 'mysql',
    logging: false
  }
)

const connectDB = async () => {
  try {
    await sequelize.authenticate()
    console.log('🟢 Conectado a MySQL')
  } catch (err) {
    console.error('🔴 Error al conectar a MySQL:', err.message)
    process.exit(1)
  }
}

module.exports = { connectDB, sequelize }
