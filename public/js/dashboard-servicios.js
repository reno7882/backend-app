// Configuración de microservicios - Comunicación directa
const API_CONFIG = {
  auth: 'http://localhost:4000',
  services: 'http://localhost:5000'
}

const API_URL = `${API_CONFIG.services}/services`

function getToken () {
  return localStorage.getItem('token')
}

async function cargarServicios () {
  try {
    // En el DASHBOARD siempre usar la ruta autenticada con filtrado por usuario
    const token = localStorage.getItem('token')
    let currentUserRole = null

    if (!token) {
      console.error('❌ No hay token de autenticación')
      alert('No hay token de autenticación. Por favor, inicia sesión nuevamente.')
      return
    }

    console.log('🔑 Token encontrado:', token.substring(0, 50) + '...')

    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      currentUserRole = payload.role // Cambiar de 'rol' a 'role'
      console.log('👤 Rol del usuario:', currentUserRole)
      console.log('📋 Payload completo:', payload)
    } catch (e) {
      console.error('❌ Error al decodificar token:', e)
      alert('Token inválido. Por favor, inicia sesión nuevamente.')
      return
    }

    console.log('🏢 Cargando servicios del dashboard para rol:', currentUserRole)

    const fetchUrl = `${API_CONFIG.services}/services`
    console.log('🌐 URL de fetch:', fetchUrl)

    const res = await fetch(fetchUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })

    console.log('📡 Respuesta del fetch:', res.status, res.statusText)

    if (!res.ok) {
      const errorText = await res.text()
      console.error('❌ Error en la respuesta:', errorText)
      alert(`Error al cargar servicios: ${res.status} - ${errorText}`)
      return
    }

    const servicios = await res.json()
    console.log('📊 Servicios recibidos:', servicios)

    const tbody = document.getElementById('tabla-servicios')
    if (!tbody) {
      console.error('❌ No se encontró el elemento tabla-servicios')
      return
    }

    tbody.innerHTML = ''

    if (!servicios || servicios.length === 0) {
      console.log('ℹ️ No hay servicios para mostrar')
      tbody.innerHTML = '<tr><td colspan="4">No hay servicios para mostrar</td></tr>'
      return
    }

    servicios.forEach(s => {
      console.log('🔍 Procesando servicio del dashboard:', s)
      const tr = document.createElement('tr')

      // En el dashboard SIEMPRE mostrar botones de acción
      tr.innerHTML = `
        <td>${s.nombre || 'Sin nombre'}</td>
        <td>${s.description || 'Sin descripción'}</td>
        <td>$${s.price || '0.00'}</td>
        <td>
          <button onclick="editar(${s.id || s._id})">Editar</button>
          <button onclick="eliminar(${s.id || s._id})">Eliminar</button>
        </td>
      `

      tbody.appendChild(tr)
    })
  } catch (error) {
    console.error('Error cargando servicios del dashboard:', error)
  }
}

function editar (id) { // eslint-disable-line no-unused-vars
  console.log('🔧 Editando servicio ID:', id)
  location.href = `editar-servicio.html?id=${id}`
}

async function eliminar (id) { // eslint-disable-line no-unused-vars
  console.log('🗑️ Eliminando servicio ID:', id)
  if (!confirm('¿Seguro que deseas eliminar este servicio?')) return

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${getToken()}` }
    })

    if (res.ok) {
      alert('Servicio eliminado')
      cargarServicios()
    } else {
      const error = await res.json()
      alert(error.message || 'Error al eliminar')
    }
  } catch (error) {
    console.error('Error al eliminar servicio:', error)
    alert('Error de conexión al eliminar el servicio')
  }
}

document.addEventListener('DOMContentLoaded', cargarServicios)
