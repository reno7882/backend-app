document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formRegistro')
  form.addEventListener('submit', registrarCliente)
})

// Configuración de microservicios - Comunicación directa
const API_CONFIG = {
  auth: 'http://localhost:4000',
  services: 'http://localhost:5000'
}

async function registrarCliente (event) {
  event.preventDefault()

  const username = document.getElementById('username').value.trim()
  const email = document.getElementById('email').value.trim()
  const password = document.getElementById('password').value

  try {
    // Usar el microservicio de autenticación
    const response = await fetch(`${API_CONFIG.auth}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // Cambiar 'nombre' por 'username' para coincidir con el esquema de la DB
      body: JSON.stringify({ username, email, password })
    })

    const data = await response.json()

    if (response.ok) {
      alert('Registro exitoso. Ahora serás redirigido.')
      window.location.href = 'cliente.html' // Cambia por la ruta real
    } else {
      alert(data.message || 'Error al registrar')
    }
  } catch (error) {
    alert('Error en la conexión al servidor')
    console.error(error)
  }
}
