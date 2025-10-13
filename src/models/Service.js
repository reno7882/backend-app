// src/models/Service.js
// const mongoose = require('mongoose')

// const serviceSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true
//   },
//   description: String,
//   createdBy: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User'
//   }
// }, { timestamps: true })

// module.exports = mongoose.model('Service', serviceSchema)

// división de código fase 7 --------------------

const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/db')

const Service = sequelize.define('Service', {
  nombre: {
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
  timestamps: true,
  tableName: 'services'
})

// Configurar asociaciones
const User = require('./User')
User.hasMany(Service, { foreignKey: 'userId', as: 'services' })
Service.belongsTo(User, { foreignKey: 'userId', as: 'creator' })

module.exports = Service
