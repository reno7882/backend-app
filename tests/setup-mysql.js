const { Sequelize, DataTypes } = require('sequelize')

// Crear una instancia de Sequelize específica para tests usando MySQL
const testSequelize = new Sequelize(
  process.env.DB_NAME || 'test_backend_app',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false, // Desactivar logs en tests
    define: {
      timestamps: true,
      createdAt: 'createdAt',
      updatedAt: 'updatedAt'
    }
  }
)

// Definir modelos específicos para tests
const User = testSequelize.define('User', {
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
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
  tableName: 'users'
})

const Service = testSequelize.define('Service', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'services'
})

// Configurar asociaciones
User.hasMany(Service, { foreignKey: 'userId', as: 'services' })
Service.belongsTo(User, { foreignKey: 'userId', as: 'creator' })

module.exports = {
  connect: async () => {
    try {
      // Configurar la base de datos de prueba
      await testSequelize.authenticate()
      console.log('✅ Conexión a base de datos de prueba establecida (MySQL)')

      // Solo sync simple sin force
      await testSequelize.sync({ force: true })
      console.log('✅ Tablas de prueba creadas')
    } catch (error) {
      console.error('❌ Error conectando a la base de datos:', error)
      // No lanzar el error, solo logearlo
      console.log('⚠️ Continuando tests sin base de datos')
    }
  },

  closeDatabase: async () => {
    try {
      await testSequelize.close()
      console.log('✅ Conexión a base de datos cerrada')
    } catch (error) {
      console.error('❌ Error cerrando la base de datos:', error)
      throw error
    }
  },

  clearDatabase: async () => {
    try {
      // Limpiar todas las tablas sin verificar si existen
      await testSequelize.query('SET FOREIGN_KEY_CHECKS = 0;')
      await testSequelize.query('DELETE FROM services;')
      await testSequelize.query('DELETE FROM users;')
      await testSequelize.query('SET FOREIGN_KEY_CHECKS = 1;')
      console.log('✅ Base de datos limpiada')
    } catch (error) {
      // Si las tablas no existen, está bien
      if (!error.message.includes("doesn't exist")) {
        console.error('❌ Error limpiando la base de datos:', error.message)
      }
    }
  },

  // Exportar modelos para usar en tests
  User,
  Service,
  testSequelize
}
