const productos = [
  { id: 1, nombre: 'Navidad en París', cat: 'viajes', emoji: '🗼', precio: 1450, desc: '7 días con vuelo, hotel y tour por los mercados navideños.' },
  { id: 2, nombre: 'Aurora en Laponia', cat: 'viajes', emoji: '🦌', precio: 2300, desc: '5 días con safari de renos y visita a Papá Noel.' },
  { id: 3, nombre: 'Nueva York Mágica', cat: 'viajes', emoji: '🗽', precio: 1900, desc: '6 días con patinaje, musicales y compras navideñas.' },
  { id: 4, nombre: 'Navidad en el Caribe', cat: 'viajes', emoji: '🏝️', precio: 1250, desc: '8 días todo incluido frente al mar.' },
  { id: 5, nombre: 'Cabaña nevada', cat: 'hoteles', emoji: '🏔️', precio: 480, desc: '3 noches en cabaña con chimenea y desayuno.' },
  { id: 6, nombre: 'Hotel Boutique Viena', cat: 'hoteles', emoji: '🏨', precio: 620, desc: '4 noches cerca del mercado de Navidad.' },
  { id: 7, nombre: 'Cena de Nochebuena', cat: 'extras', emoji: '🍽️', precio: 85, desc: 'Cena especial de 5 platos con música en vivo.' },
  { id: 8, nombre: 'Kit viajero navideño', cat: 'extras', emoji: '🎒', precio: 45, desc: 'Gorro, bufanda, termo y mini árbol de viaje.' },
  { id: 9, nombre: 'Seguro de viaje', cat: 'extras', emoji: '🛡️', precio: 60, desc: 'Cobertura médica y de cancelación.' }
];

const lista = document.getElementById('lista');
const vacio = document.getElementById('vacio');
const buscar = document.getElementById('buscar');
const filtros = document.getElementById('filtros');
const contador = document.getElementById('contador');
const aviso = document.getElementById('aviso');

let categoria = 'todos';

function obtenerReservas() {
  try { return JSON.parse(localStorage.getItem('reservas')) || []; }
  catch { return []; }
}
function guardarReservas(r) { localStorage.setItem('reservas', JSON.stringify(r)); }

function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.classList.add('ver');
  setTimeout(() => aviso.classList.remove('ver'), 2000);
}

function actualizarContador() { contador.textContent = obtenerReservas().length; }

function render() {
  const texto = buscar.value.toLowerCase().trim();
  const reservas = obtenerReservas();

  const filtrados = productos.filter(p =>
    (categoria === 'todos' || p.cat === categoria) &&
    (p.nombre.toLowerCase().includes(texto) || p.desc.toLowerCase().includes(texto))
  );

  lista.innerHTML = filtrados.map(p => {
    const yaEsta = reservas.some(r => r.id === p.id);
    return `
      <article class="producto">
        <div class="img">${p.emoji}</div>
        <div class="info">
          <span class="etiqueta">${p.cat}</span>
          <h3>${p.nombre}</h3>
          <p>${p.desc}</p>
          <div class="precio">$${p.precio.toLocaleString()}</div>
          <button class="reservar ${yaEsta ? 'hecho' : ''}" data-id="${p.id}">
            ${yaEsta ? '✔ Agregado' : 'Reservar 🎁'}
          </button>
        </div>
      </article>`;
  }).join('');

  vacio.hidden = filtrados.length > 0;
}

lista.addEventListener('click', e => {
  const btn = e.target.closest('.reservar');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  let reservas = obtenerReservas();

  if (reservas.some(r => r.id === id)) {
    reservas = reservas.filter(r => r.id !== id);
    mostrarAviso('Producto quitado de tu reserva');
  } else {
    const p = productos.find(x => x.id === id);
    reservas.push({ id: p.id, nombre: p.nombre, precio: p.precio });
    mostrarAviso('¡Agregado a tu reserva! 🎄');
  }
  guardarReservas(reservas);
  actualizarContador();
  render();
});

filtros.addEventListener('click', e => {
  const btn = e.target.closest('.filtro');
  if (!btn) return;
  document.querySelectorAll('.filtro').forEach(f => f.classList.remove('activo'));
  btn.classList.add('activo');
  categoria = btn.dataset.cat;
  render();
});

buscar.addEventListener('input', render);

document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('menu').classList.toggle('abierto');
});

actualizarContador();
render();