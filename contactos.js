const listaReserva = document.getElementById('listaReserva');
const totalEl = document.getElementById('total');
const form = document.getElementById('formulario');
const exito = document.getElementById('exito');

function obtenerReservas() {
  try { return JSON.parse(localStorage.getItem('reservas')) || []; }
  catch { return []; }
}

function pintarReserva() {
  const reservas = obtenerReservas();
  if (reservas.length === 0) {
    listaReserva.innerHTML = '<li class="vacio">Aún no agregaste productos.</li>';
    totalEl.textContent = '$0';
    return;
  }
  listaReserva.innerHTML = reservas.map(r => `
    <li>
      <span>${r.nombre}</span>
      <span>$${r.precio.toLocaleString()}
        <button class="quitar" data-id="${r.id}" title="Quitar">✖</button>
      </span>
    </li>`).join('');
  const total = reservas.reduce((suma, r) => suma + r.precio, 0);
  totalEl.textContent = '$' + total.toLocaleString();
}

listaReserva.addEventListener('click', e => {
  const btn = e.target.closest('.quitar');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const nuevas = obtenerReservas().filter(r => r.id !== id);
  localStorage.setItem('reservas', JSON.stringify(nuevas));
  pintarReserva();
});

// Validación
function marcarError(campo, mensaje) {
  const input = document.getElementById(campo);
  const small = document.getElementById('e-' + campo);
  input.classList.toggle('invalido', !!mensaje);
  if (small) small.textContent = mensaje;
  return !mensaje;
}

function validar() {
  let ok = true;
  const nombre = document.getElementById('nombre').value.trim();
  const correo = document.getElementById('correo').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const fecha = document.getElementById('fecha').value;
  const personas = Number(document.getElementById('personas').value);

  ok = marcarError('nombre', nombre.length < 3 ? 'Escribe tu nombre completo.' : '') && ok;
  ok = marcarError('correo', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) ? 'Correo no válido.' : '') && ok;
  ok = marcarError('telefono', !/^[+\d\s-]{7,}$/.test(telefono) ? 'Teléfono no válido.' : '') && ok;

  let errFecha = '';
  if (!fecha) errFecha = 'Elige una fecha.';
  else if (new Date(fecha) < new Date(new Date().toDateString())) errFecha = 'La fecha ya pasó.';
  ok = marcarError('fecha', errFecha) && ok;

  ok = marcarError('personas', (personas < 1 || personas > 20) ? 'Entre 1 y 20 personas.' : '') && ok;
  return ok;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  exito.hidden = true;
  if (!validar()) return;

  const solicitud = {
    nombre: document.getElementById('nombre').value.trim(),
    correo: document.getElementById('correo').value.trim(),
    telefono: document.getElementById('telefono').value.trim(),
    fecha: document.getElementById('fecha').value,
    personas: Number(document.getElementById('personas').value),
    mensaje: document.getElementById('mensaje').value.trim(),
    productos: obtenerReservas(),
    creada: new Date().toISOString()
  };

  // Guardamos la solicitud en el navegador (sin servidor)
  const historial = JSON.parse(localStorage.getItem('solicitudes') || '[]');
  historial.push(solicitud);
  localStorage.setItem('solicitudes', JSON.stringify(historial));
  localStorage.removeItem('reservas');

  exito.textContent = `🎉 ¡Gracias, ${solicitud.nombre}! Recibimos tu solicitud y te escribiremos a ${solicitud.correo}.`;
  exito.hidden = false;
  form.reset();
  document.getElementById('personas').value = 1;
  pintarReserva();
});

document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('menu').classList.toggle('abierto');
});

// Fecha mínima = hoy
document.getElementById('fecha').min = new Date().toISOString().split('T')[0];

pintarReserva();