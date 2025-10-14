// backup-restore-data.js - Script para respaldar y restaurar datos
const mysql = require('mysql2/promise')

const DB_CONFIG = {
  host: 'localhost',
  port: 3307,
  user: 'app_user',
  password: '@Tecmilenio2025',
  database: 'mysql_app'
}

async function backupData () {
  console.log('📦 Creando backup de datos...')

  try {
    const connection = await mysql.createConnection(DB_CONFIG)

    // Backup usuarios
    const [users] = await connection.execute('SELECT * FROM users')
    console.log(`✅ ${users.length} usuarios respaldados`)

    // Backup servicios
    const [services] = await connection.execute('SELECT * FROM services')
    console.log(`✅ ${services.length} servicios respaldados`)

    const backup = {
      timestamp: new Date().toISOString(),
      users,
      services
    }

    // Guardar backup
    const fs = require('fs')
    const backupPath = './scripts/data-backup.json'
    fs.writeFileSync(backupPath, JSON.stringify(backup, null, 2))

    console.log(`💾 Backup guardado en: ${backupPath}`)
    await connection.end()
  } catch (error) {
    console.error('❌ Error en backup:', error.message)
  }
}

async function restoreData () {
  console.log('🔄 Restaurando datos desde backup...')

  try {
    const fs = require('fs')
    const backupPath = './scripts/data-backup.json'

    if (!fs.existsSync(backupPath)) {
      console.log('⚠️  No hay backup disponible')
      return
    }

    const backup = JSON.parse(fs.readFileSync(backupPath, 'utf8'))
    console.log(`📅 Backup del: ${backup.timestamp}`)

    const connection = await mysql.createConnection(DB_CONFIG)

    // Restaurar usuarios (si no existen)
    for (const user of backup.users) {
      try {
        await connection.execute(
          'INSERT IGNORE INTO users (id, username, email, password, role, isActive, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [user.id, user.username, user.email, user.password, user.role, user.isActive, user.createdAt, user.updatedAt]
        )
      } catch (err) {
        // Ignorar duplicados
      }
    }

    // Restaurar servicios (si no existen)
    for (const service of backup.services) {
      try {
        await connection.execute(
          'INSERT IGNORE INTO services (id, nombre, description, price, category, isActive, userId, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [service.id, service.nombre, service.description, service.price, service.category || null, service.isActive, service.userId, service.createdAt, service.updatedAt]
        )
      } catch (err) {
        // Ignorar duplicados
      }
    }

    console.log(`✅ ${backup.users.length} usuarios y ${backup.services.length} servicios restaurados`)
    await connection.end()
  } catch (error) {
    console.error('❌ Error en restauración:', error.message)
  }
}

// Ejecutar según parámetro
const action = process.argv[2]
if (action === 'backup') {
  backupData()
} else if (action === 'restore') {
  restoreData()
} else {
  console.log(`
📦 Script de Backup/Restore de Datos

Uso:
  node scripts/backup-restore-data.js backup   # Crear backup
  node scripts/backup-restore-data.js restore  # Restaurar datos

💡 Recomendación: Ejecuta backup después de crear datos importantes
  `)
}
