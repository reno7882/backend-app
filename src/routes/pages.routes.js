const express = require('express')
const router = express.Router()
const path = require('path')
const verifyToken = require('../middlewares/verifyToken')
const verifyRole = require('../middlewares/verifyRole')

router.get('/dashboard', verifyToken, verifyRole(['admin', 'superadmin']), (req, res) => {
  res.sendFile(path.join(__dirname, '../../public/dashboard.html'))
})

router.get('/crear-servicio', verifyToken, verifyRole(['admin', 'superadmin']), (req, res) => {
  res.sendFile(path.join(__dirname, '../../public/crear-servicio.html'))
})

module.exports = router
