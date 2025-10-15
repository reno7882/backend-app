// Servidor ultra minimalista para debug
const express = require('express')
const app = express()
const PORT = 3001

app.use(express.json())

app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor funcionando' })
})

app.get('/test', (req, res) => {
  res.json({ test: 'OK' })
})

app.listen(PORT, () => {
  console.log(`Servidor funcionando en puerto ${PORT}`)
})
