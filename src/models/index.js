// src/models/index.js
const User = require('./User')
const Service = require('./Service')

// Definir relaciones entre modelos
User.hasMany(Service, {
    foreignKey: 'creadoPor',
    as: 'services'
})

Service.belongsTo(User, {
    foreignKey: 'creadoPor',
    as: 'creator'
})

module.exports = {
    User,
    Service
}
