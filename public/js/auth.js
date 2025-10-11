/* eslint-disable */
// public/js/auth.js
async function login(event) {
  event.preventDefault()

  const email = document.getElementById('email').value
  const password = document.getElementById('password').value

  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })

  const data = await response.json()

  if (response.ok) {
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    localStorage.setItem('userId', data.user.id) // Guardar ID del usuario
    localStorage.setItem('userRole', data.user.role) // Guardar rol del usuario
    location.href = 'dashboard.html'
  } else {
    alert(data.message || 'Login incorrecto')
  }
}

// public/js/auth.js
export function verificarAcceso(rolesPermitidos = []) {
  const token = localStorage.getItem('token')
  if (!token) {
    window.location.href = 'index.html'
    return
  }

  const payload = JSON.parse(atob(token.split('.')[1]))
  const userRole = payload.role

  if (!rolesPermitidos.includes(userRole)) {
    alert('Acceso denegado')
    window.location.href = 'index.html'
  }
}
