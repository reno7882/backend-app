# Dockerfile para Service Service
FROM node:18-alpine

# Información del contenedor
LABEL maintainer="reno7882"
LABEL description="Service Service - Microservicio de Gestión de Servicios"

# Instalar dependencias del sistema
RUN apk add --no-cache wget

# Crear directorio de trabajo
WORKDIR /app

# Crear usuario no root
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install --only=production && npm cache clean --force# Copiar código fuente
COPY . .

# Cambiar permisos
RUN chown -R nodejs:nodejs /app
USER nodejs

# Exponer puerto
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:5000/health || exit 1

# Comando por defecto
CMD ["node", "src/app.js"]