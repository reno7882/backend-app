// const mongoose = require('mongoose')

// const userSchema = new mongoose.Schema({
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//     lowercase: true,
//     trim: true
//   },
//   password: {
//     type: String,
//     required: true
//   }
// }, {
//   timestamps: true // Crea campos createdAt y updatedAt automáticamente
// })

// module.exports = mongoose.model('User', userSchema)

// División de código fase 5 -----------------------------

// const mongoose = require('mongoose')

// const userSchema = new mongoose.Schema({
//   username: {
//     type: String,
//     required: true,
//     unique: true
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//     lowercase: true,
//     trim: true
//   },
//   password: {
//     type: String,
//     required: true
//   },
//   role: {
//     type: String,
//     enum: ['admin', 'cliente'],
//     default: 'cliente'
//   }
// }, { timestamps: true })

// module.exports = mongoose.model('User', userSchema)

// División de código fase 5 agreagar super admin -----------------------------

const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/db')

const User = sequelize.define('User', {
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
    type: DataTypes.ENUM('admin', 'cliente', 'superadmin'),
    defaultValue: 'cliente'
  }
}, {
  timestamps: true,
  tableName: 'users'
})

module.exports = User
