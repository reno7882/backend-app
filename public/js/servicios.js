async function cargarServicios() {
  try {
    const res = await fetch('/api/services')
    const servicios = await res.json()

    const tbody = document.getElementById('tabla-servicios')
    tbody.innerHTML = ''

    servicios.forEach(s => {
      const tr = document.createElement('tr')
      tr.innerHTML = `
      <td>${s.nombre}</td>
      <td>${s.descripcion || ''}</td>
      <td>${s.precio}</td>
      `
      tbody.appendChild(tr)
    })
  } catch (error) {
    console.error('Error cargando servicios:', error)
  }
}

cargarServicios()
const API_URL = '/api/services'

function getToken() {
  return localStorage.getItem('token')
}

async function cargarServicios() {
  const res = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${getToken()}` }
  })
  const servicios = await res.json()

  const tbody = document.getElementById('tabla-servicios')
  tbody.innerHTML = ''

  const currentUserId = localStorage.getItem('userId')
  const currentUserRole = localStorage.getItem('userRole')

  servicios.forEach(s => {
    const creadorId = s.creadoPor?._id || s.creadoPor

    const puedeEditar = currentUserRole === 'superadmin' || creadorId === currentUserId

    const tr = document.createElement('tr')
    tr.innerHTML = `
      <td>${s.nombre}</td>
      <td>${s.descripcion || ''}</td>
      <td>${s.precio}</td>
      <td>
        ${puedeEditar ? `<button onclick="editar('${s._id}')">Editar</button>` : ''}
        ${puedeEditar ? `<button onclick="eliminar('${s._id}')">Eliminar</button>` : ''}
      </td>
    `
    tbody.appendChild(tr)
  })
}

function editar(id) {
  location.href = `editar-servicio.html?id=${id}`
}

async function eliminar(id) {
  if (!confirm('¿Seguro que deseas eliminar este servicio?')) return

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
}

document.addEventListener('DOMContentLoaded', cargarServicios)
