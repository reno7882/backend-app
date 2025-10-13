// check-test-data.js - Verificar datos en BD de test
require('dotenv').config({ path: '.env.test' })

const { Sequelize, DataTypes } = require('sequelize')

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false
  }
)

// Modelos
const User = sequelize.define('User', {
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

const Service = sequelize.define('Service', {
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

async function checkTestData () {
  try {
    await sequelize.authenticate()
    console.log(`🟢 Conectado a BD de TEST: ${process.env.DB_NAME}`)

    const users = await User.findAll()
    const services = await Service.findAll()

    console.log('\n👥 Usuarios en BD de TEST:')
    if (users.length === 0) {
      console.log('- No hay usuarios')
    } else {
      users.forEach(user => {
        console.log(`- ${user.username} (${user.email}) - ${user.role}`)
      })
    }

    console.log('\n🛠️ Servicios en BD de TEST:')
    if (services.length === 0) {
      console.log('- No hay servicios')
    } else {
      services.forEach(service => {
        console.log(`- ${service.name} - $${service.price} (creado por: ${service.userId})`)
      })
    }

    console.log(`\n📊 Total: ${users.length} usuarios, ${services.length} servicios`)
  } catch (error) {
    console.error('🔴 Error:', error.message)
  } finally {
    await sequelize.close()
  }
}

checkTestData()
