const API_URL = '/api/services'

function getToken () {
  return localStorage.getItem('token')
}

function getIdFromUrl () {
  const params = new URLSearchParams(window.location.search)
  return params.get('id')
}

async function cargarServicio () {
  const id = getIdFromUrl()
  if (!id) {
    alert('ID de servicio no proporcionado')
    window.location.href = 'dashboard.html'
    return
  }

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    })
    if (res.ok) {
      const service = await res.json()
      document.getElementById('nombre').value = service.nombre
      document.getElementById('descripcion').value = service.description || ''
      document.getElementById('precio').value = service.price
    } else {
      alert('No se encontró el servicio')
      window.location.href = 'dashboard.html'
    }
  } catch (error) {
    alert('Error al obtener el servicio')
    console.error(error)
  }
}

document.getElementById('formEditarServicio').addEventListener('submit', async e => {
  e.preventDefault()

  const id = getIdFromUrl()
  const nombre = document.getElementById('nombre').value.trim()
  const descripcion = document.getElementById('descripcion').value.trim()
  const precio = parseFloat(document.getElementById('precio').value)

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ nombre, descripcion, precio })
    })

    if (res.ok) {
      alert('Servicio actualizado con éxito')
      window.location.href = 'dashboard.html'
    } else {
      const data = await res.json()
      alert(data.message || 'Error al actualizar el servicio')
    }
  } catch (error) {
    alert('Error en la conexión al servidor')
    console.error(error)
  }
})

document.addEventListener('DOMContentLoaded', cargarServicio)
