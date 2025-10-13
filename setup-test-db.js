// setup-test-db.js - Crear base de datos y tablas de test
require('dotenv').config({ path: '.env.test' })

const { Sequelize, DataTypes } = require('sequelize')

async function setupTestDatabase () {
  console.log('🔧 Configurando base de datos de test...')

  // Conectar a MySQL sin especificar base de datos
  const rootSequelize = new Sequelize('', 'root', '@Tecmilenio2025', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
  })

  try {
    // Crear la base de datos si no existe
    await rootSequelize.query('CREATE DATABASE IF NOT EXISTS test_backend_app;')
    console.log('✅ Base de datos test_backend_app creada/verificada')
    await rootSequelize.close()

    // Conectar a la base de datos específica
    const testSequelize = new Sequelize('test_backend_app', 'root', '@Tecmilenio2025', {
      host: 'localhost',
      dialect: 'mysql',
      logging: false
    })

    await testSequelize.authenticate()
    console.log('✅ Conexión a test_backend_app establecida')

    // Definir modelos
    const User = testSequelize.define('User', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false
      },
      role: {
        type: DataTypes.ENUM('superadmin', 'admin', 'cliente'),
        defaultValue: 'cliente'
      }
    }, {
      tableName: 'users',
      timestamps: true
    })

    const Service = testSequelize.define('Service', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      description: {
        type: DataTypes.TEXT
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
      },
      userId: {
        type: DataTypes.INTEGER,
        references: {
          model: User,
          key: 'id'
        }
      }
    }, {
      tableName: 'services',
      timestamps: true
    })

    // Asociaciones
    User.hasMany(Service, { foreignKey: 'userId' })
    Service.belongsTo(User, { foreignKey: 'userId' })

    // Crear tablas
    await testSequelize.sync({ force: true })
    console.log('✅ Tablas de test creadas exitosamente')

    await testSequelize.close()
    console.log('✅ Setup de base de datos completado')
  } catch (error) {
    console.error('❌ Error configurando base de datos:', error.message)
    process.exit(1)
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  setupTestDatabase()
}

module.exports = { setupTestDatabase }
