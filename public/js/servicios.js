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
    // En el HOME PÚBLICO siempre mostrar todos los servicios
    // Solo el dashboard debe filtrar por usuario
    const apiUrl = `${API_CONFIG.services}/services/public` // SIEMPRE vista pública en el home
    const headers = {}

    console.log('🌐 Cargando todos los servicios públicos')

    const res = await fetch(apiUrl, { headers })
    const servicios = await res.json()

    const tbody = document.getElementById('tabla-servicios')
    tbody.innerHTML = ''

    servicios.forEach(s => {
      console.log('🔍 Servicio:', s) // Para depurar la estructura
      const tr = document.createElement('tr')

      // HOME PÚBLICO: Solo mostrar información, sin botones de acción
      tr.innerHTML = `
        <td>${s.nombre}</td>
        <td>${s.description || ''}</td>
        <td>$${s.price || '0.00'}</td>
      `

      tbody.appendChild(tr)
    })
  } catch (error) {
    console.error('Error cargando servicios:', error)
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
