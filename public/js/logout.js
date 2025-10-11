// public/js/logout.js
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('token')
    window.location.href = 'index.html' // o ruta a login
  })
})
