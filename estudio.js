const form = document.querySelector('#brief');
const service = form.elements.servicio;
const units = form.elements.unidades;
const feedback = document.querySelector('#feedback');
const packages = {
  'Identidad visual': ['Número de identidades', 'sistema visual', 'sistemas visuales', 'guía de uso y archivos editables por identidad'],
  'Videos y animaciones': ['Número de piezas', 'pieza', 'piezas', 'guion y montaje por pieza'],
  'Automatización comercial': ['Número de flujos', 'flujo', 'flujos', 'configuración y prueba por flujo']
};
function updateScope() {
  const [label, singular, plural, details] = packages[service.value] ?? ['Cantidad', 'unidad', 'unidades', service.value];
  document.querySelector('#unit-label').textContent = label;
  const count = units.valueAsNumber;
  document.querySelector('#scope').textContent = units.validity.valid
    ? `${count} ${count === 1 ? singular : plural} · ${details}.`
    : 'Elige entre 1 y 10 unidades.';
}
service.addEventListener('change', updateScope);
units.addEventListener('input', updateScope);
updateScope();
const play = document.querySelector('#animate');
const poster = document.querySelector('#poster');
const timing = {duration: 6000, fill: 'both', easing: 'ease-in-out'};
const tracks = [
  poster.querySelector('.orbit').animate([
    {transform:'translateX(45%) rotate(-25deg) scale(.45)', opacity:.15},
    {transform:'translateX(-12%) rotate(48deg) scale(.88)', opacity:1},
    {transform:'rotate(27deg) scaleX(.7)', opacity:1}
  ], timing),
  poster.querySelector('strong').animate([
    {transform:'translateY(100%) scale(.65)', opacity:0},
    {transform:'translateY(-6%) scale(1.04)', opacity:1, offset:.55},
    {transform:'none', opacity:1}
  ], timing)
];
tracks.forEach(track => track.cancel());
play.onclick = () => {
  const pause = tracks[0].playState === 'running';
  for (const track of tracks) pause ? track.pause() : track.play();
  play.textContent = pause ? 'Continuar animación ▷' : 'Pausar animación';
  document.querySelector('#play-status').textContent = pause ? 'En pausa' : '';
};
tracks[0].onfinish = () => {
  play.textContent = 'Volver a reproducir ↻';
  document.querySelector('#play-status').textContent = 'Fin de la pieza';
};
const demo = document.querySelector('#demo-form');
const next = document.querySelector('#demo-next');
demo.onsubmit = event => {
  event.preventDefault();
  const name = demo.elements.proyecto.value.trim();
  if (!name) { demo.elements.proyecto.focus(); return; }
  document.querySelector('#demo-empty').hidden = true;
  document.querySelector('#demo-row').hidden = false;
  document.querySelector('#demo-name').textContent = name;
  document.querySelector('#demo-service').textContent = demo.elements.servicio.value;
  document.querySelector('#demo-state').textContent = 'Nueva solicitud';
  document.querySelector('#demo-task').textContent = 'Tarea pendiente · Revisar el alcance del proyecto.';
  next.hidden = false;
};
next.onclick = () => {
  document.querySelector('#demo-state').textContent = 'En seguimiento';
  document.querySelector('#demo-task').textContent = 'Siguiente tarea · Preparar preguntas para la primera conversación.';
  next.hidden = true;
};
form.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(form);
  const message = ['Hola, Anahí. Me gustaría cotizar un proyecto.', 'Servicio: ' + values.get('servicio'), 'Cantidad: ' + values.get('unidades'), 'Nombre: ' + values.get('nombre'), 'Correo: ' + values.get('correo'), 'Objetivo: ' + values.get('descripcion')].join('\n');
  location.assign('https://wa.me/529614495859?text=' + encodeURIComponent(message));
});
const cleanDevice = document.querySelector('#clean-device');
const cleanAction = document.querySelector('#clean-action');
const cleanReset = document.querySelector('#clean-reset');
const historyList = document.querySelector('#clean-history');
const cleanStages = [
  ['Recepción · 0 equipos registrados', 'Taller Nube llega con un equipo. Registra su ingreso para abrir la ficha.', 'Registrar ingreso →'],
  ['Ficha DEMO-001 · 1 equipo registrado', 'El ingreso ya tiene folio y responsable. El siguiente paso es documentar el servicio propuesto.', 'Preparar cotización →'],
  ['Cotización DEMO-C01 preparada', 'La propuesta de revisión y limpieza está asociada a la ficha DEMO-001. Registra ahora el siguiente contacto.', 'Registrar seguimiento →'],
  ['Ficha DEMO-001 · En seguimiento', 'La próxima persona que atienda a Taller Nube puede consultar el equipo, la propuesta y el acuerdo de contacto.', '']
];
let cleanStep = 0;
function renderCleanDemo() {
  const [heading, detail, action] = cleanStages[cleanStep];
  document.querySelector('#clean-heading').textContent = heading;
  document.querySelector('#clean-detail').textContent = detail;
  cleanDevice.disabled = cleanStep > 0;
  cleanAction.hidden = !action;
  cleanAction.textContent = action;
  cleanReset.hidden = cleanStep === 0;
  document.querySelectorAll('.clean-track li').forEach((item, index) => {
    item.classList.toggle('done', index < cleanStep);
  });
}
cleanAction.onclick = () => {
  const events = [
    'Ingreso · ' + cleanDevice.value + ' recibido de Taller Nube. Folio DEMO-001.',
    'Cotización · Propuesta DEMO-C01 vinculada al equipo. Servicio propuesto: revisión y limpieza.',
    'Seguimiento · Llamada de ejemplo registrada. Próxima tarea: confirmar la autorización del servicio.'
  ];
  const entry = document.createElement('li');
  entry.textContent = events[cleanStep];
  historyList.append(entry);
  cleanStep++;
  renderCleanDemo();
  if (cleanStep === 3) cleanReset.focus();
};
cleanReset.onclick = () => {
  cleanStep = 0;
  historyList.replaceChildren();
  cleanDevice.selectedIndex = 0;
  renderCleanDemo();
  cleanDevice.focus();
};
const fechaChiapas = new Intl.DateTimeFormat('en-CA', {year:'numeric',month:'2-digit',timeZone:'America/Mexico_City'}).formatToParts(new Date());
const mesPromocional = fechaChiapas.some(p=>p.type==='year' && p.value==='2026') && fechaChiapas.some(p=>p.type==='month' && p.value==='12');
document.querySelector('#navidad-arr').hidden = !mesPromocional;
