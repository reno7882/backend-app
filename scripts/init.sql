-- Script de inicialización para Docker MySQL
-- Este script se ejecuta automáticamente cuando se crea el contenedor

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS mysql_app;

-- Usar la base de datos
USE mysql_app;

-- Crear usuario específico para la aplicación (opcional, ya se hace con variables de entorno)
-- CREATE USER IF NOT EXISTS 'app_user'@'%' IDENTIFIED BY '@Tecmilenio2025';
-- GRANT ALL PRIVILEGES ON mysql_app.* TO 'app_user'@'%';
-- FLUSH PRIVILEGES;

-- Las tablas se crearán automáticamente con Sequelize.sync()
-- Este script es principalmente para asegurar que la base de datos existe

SELECT 'Database mysql_app initialized successfully' AS message;