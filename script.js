// Menú móvil
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('menu').classList.toggle('abierto');
});

// Nieve
const contNieve = document.getElementById('nieve');
function crearCopo() {
  const copo = document.createElement('div');
  copo.className = 'copo';
  copo.textContent = Math.random() > 0.5 ? '❄' : '❅';
  copo.style.left = Math.random() * 100 + 'vw';
  copo.style.fontSize = (Math.random() * 14 + 10) + 'px';
  copo.style.animationDuration = (Math.random() * 6 + 6) + 's';
  contNieve.appendChild(copo);
  setTimeout(() => copo.remove(), 12000);
}
setInterval(crearCopo, 300);

// Cuenta regresiva a Navidad
function actualizarCuenta() {
  const ahora = new Date();
  let navidad = new Date(ahora.getFullYear(), 11, 25);
  if (ahora > navidad) navidad = new Date(ahora.getFullYear() + 1, 11, 25);
  const diff = navidad - ahora;

  document.getElementById('d').textContent = Math.floor(diff / 86400000);
  document.getElementById('h').textContent = Math.floor(diff / 3600000) % 24;
  document.getElementById('m').textContent = Math.floor(diff / 60000) % 60;
  document.getElementById('s').textContent = Math.floor(diff / 1000) % 60;
}
actualizarCuenta();
setInterval(actualizarCuenta, 1000);