// auth-service/src/models/User.js
const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/db')

const User = sequelize.define('User', {
  username: { // Cambiar de 'nombre' a 'username'
    type: DataTypes.STRING,
    allowNull: false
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
  role: { // Cambiar de 'rol' a 'role'
    type: DataTypes.ENUM('cliente', 'admin', 'superadmin'),
    defaultValue: 'cliente'
  }
}, {
  tableName: 'users',
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
})

module.exports = User
