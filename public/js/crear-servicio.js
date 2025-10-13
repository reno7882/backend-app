// Configuración de microservicios - Comunicación directa
const API_CONFIG = {
  auth: 'http://localhost:4000',
  services: 'http://localhost:5000'
}

const API_URL = `${API_CONFIG.services}/services`

function getToken () {
  return localStorage.getItem('token')
}

document.getElementById('formCrearServicio').addEventListener('submit', async e => {
  e.preventDefault()

  const nombre = document.getElementById('nombre').value.trim()
  const description = document.getElementById('descripcion').value.trim() // Cambiar variable a 'description'
  const price = parseFloat(document.getElementById('precio').value) // Cambiar variable a 'price'

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ nombre, description, price }) // Usar nuevos nombres
    })

    if (res.ok) {
      alert('Servicio creado con éxito')
      window.location.href = 'dashboard.html'
    } else {
      const data = await res.json()
      alert(data.message || 'Error al crear el servicio')
    }
  } catch (error) {
    alert('Error en la conexión al servidor')
    console.error(error)
  }
})
