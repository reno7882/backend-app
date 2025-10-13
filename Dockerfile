# Dockerfile para aplicación Node.js con MySQL
FROM node:18-alpine

# Información del mantenedor
LABEL maintainer="reno7882"
LABEL description="Backend App con Node.js, Express y MySQL"

# Instalar dependencias del sistema necesarias para healthcheck
RUN apk add --no-cache wget

# Crear directorio de trabajo
WORKDIR /app

# Crear usuario no root para seguridad
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci --only=production && npm cache clean --force

# Copiar código fuente
COPY . .

# Cambiar permisos al usuario nodejs
RUN chown -R nodejs:nodejs /app
USER nodejs

# Exponer puerto
EXPOSE 4000

# Comando de salud para verificar que la app está funcionando
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:4000/api/health || exit 1

# Comando por defecto
CMD ["node", "server.js"]