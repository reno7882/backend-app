/* eslint-disable */
// public/js/auth.js
console.log('🔧 Script auth.js cargado al inicio');

// Configuración de microservicios - Comunicación directa
const API_CONFIG = {
  auth: 'http://localhost:4000',
  services: 'http://localhost:5000'
};

async function login (event) {
  console.log('📝 Función login ejecutada');
  event.preventDefault()

  const email = document.getElementById('email').value
  const password = document.getElementById('password').value

  console.log('📤 Enviando petición de login para:', email);

  // Usar el microservicio de autenticación directamente
  const response = await fetch(`${API_CONFIG.auth}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })

  console.log('📥 Respuesta recibida:', response.status, response.statusText);
  const data = await response.json()
  console.log('📊 Datos de respuesta:', data);

  if (response.ok) {
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user)) // ⬅️ Guardamos el usuario y su rol
    console.log('✅ Token guardado:', data.token)
    console.log('✅ Usuario guardado:', data.user)

    // Redirigir según el rol del usuario
    if (data.user.role === 'admin' || data.user.role === 'superadmin') {
      location.href = 'dashboard.html'
    } else {
      // Cliente va al home
      location.href = 'index.html'
    }
  } else {
    console.log('❌ Error de login:', data.message);
    document.getElementById('login-error').textContent = data.message || 'Login incorrecto';
  }

  return false; // Prevenir envío del formulario
}

// Exponer la función login al ámbito global
window.login = login;

// Agregar event listener cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function () {
  console.log('🎯 DOM cargado, agregando event listener');
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', login);
    console.log('✅ Event listener agregado al formulario');
  } else {
    console.log('❌ No se encontró el formulario loginForm');
  }
});

// public/js/auth.js
function verificarAcceso (rolesPermitidos = []) {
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

window.verificarAcceso = verificarAcceso;
