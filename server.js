// ============================================================
// API de Gestión de Citas Médicas
// ============================================================
import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
app.use(express.json());

// =================== Helpers ======================
const dataPath = path.join(process.cwd(), 'data');
const readJSON = (file) => JSON.parse(fs.readFileSync(path.join(dataPath, file)));
const writeJSON = (file, data) => fs.writeFileSync(path.join(dataPath, file), JSON.stringify(data, null, 2));

// ============================================================
// PACIENTES
// ============================================================
app.post('/pacientes', (req, res) => {
  const pacientes = readJSON('pacientes.json');
  const { nombre, edad, telefono, email } = req.body;

  if (!telefono) return res.status(400).json({ error: 'Teléfono obligatorio' });
  if (edad <= 0) return res.status(400).json({ error: 'Edad inválida' });
  if (pacientes.find(p => p.email === email)) return res.status(400).json({ error: 'Email ya registrado' });

  const nuevo = {
    id: `P${(pacientes.length + 1).toString().padStart(3, '0')}`,
    nombre, edad, telefono, email,
    fechaRegistro: new Date().toISOString().split('T')[0]
  };
  pacientes.push(nuevo);
  writeJSON('pacientes.json', pacientes);
  res.status(201).json(nuevo);
});

app.get('/pacientes', (req, res) => res.json(readJSON('pacientes.json')));
app.get('/pacientes/:id', (req, res) => {
  const paciente = readJSON('pacientes.json').find(p => p.id === req.params.id);
  paciente ? res.json(paciente) : res.status(404).json({ error: 'Paciente no encontrado' });
});

app.put('/pacientes/:id', (req, res) => {
  const pacientes = readJSON('pacientes.json');
  const index = pacientes.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Paciente no encontrado' });
  pacientes[index] = { ...pacientes[index], ...req.body };
  writeJSON('pacientes.json', pacientes);
  res.json(pacientes[index]);
});

app.get('/pacientes/:id/historial', (req, res) => {
  const citas = readJSON('citas.json').filter(c => c.pacienteId === req.params.id);
  res.json(citas);
});

// ============================================================
// DOCTORES
// ============================================================
app.post('/doctores', (req, res) => {
  const doctores = readJSON('doctores.json');
  const { nombre, especialidad, horarioInicio, horarioFin, diasDisponibles } = req.body;

  if (!nombre || !especialidad) return res.status(400).json({ error: 'Faltan campos obligatorios' });
  if (horarioInicio >= horarioFin) return res.status(400).json({ error: 'Horario inválido' });
  if (!diasDisponibles?.length) return res.status(400).json({ error: 'Debe tener días disponibles' });
  if (doctores.find(d => d.nombre === nombre && d.especialidad === especialidad))
    return res.status(400).json({ error: 'Doctor duplicado' });

  const nuevo = {
    id: `D${(doctores.length + 1).toString().padStart(3, '0')}`,
    nombre, especialidad, horarioInicio, horarioFin, diasDisponibles
  };
  doctores.push(nuevo);
  writeJSON('doctores.json', doctores);
  res.status(201).json(nuevo);
});

app.get('/doctores', (req, res) => res.json(readJSON('doctores.json')));
app.get('/doctores/:id', (req, res) => {
  const doctor = readJSON('doctores.json').find(d => d.id === req.params.id);
  doctor ? res.json(doctor) : res.status(404).json({ error: 'Doctor no encontrado' });
});

app.get('/doctores/especialidad/:especialidad', (req, res) => {
  const doctores = readJSON('doctores.json').filter(d => d.especialidad.toLowerCase() === req.params.especialidad.toLowerCase());
  res.json(doctores);
});

// ============================================================
// CITAS
// ============================================================
app.post('/citas', (req, res) => {
  const citas = readJSON('citas.json');
  const pacientes = readJSON('pacientes.json');
  const doctores = readJSON('doctores.json');
  const { pacienteId, doctorId, fecha, hora, motivo } = req.body;

  const paciente = pacientes.find(p => p.id === pacienteId);
  const doctor = doctores.find(d => d.id === doctorId);
  if (!paciente) return res.status(400).json({ error: 'Paciente no existe' });
  if (!doctor) return res.status(400).json({ error: 'Doctor no existe' });

  const fechaCita = new Date(fecha);
  if (fechaCita <= new Date()) return res.status(400).json({ error: 'Fecha debe ser futura' });

  const diasSemana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const dia = diasSemana[fechaCita.getDay()];
  if (!doctor.diasDisponibles.includes(dia)) return res.status(400).json({ error: 'Doctor no trabaja ese día' });

  if (hora < doctor.horarioInicio || hora > doctor.horarioFin)
    return res.status(400).json({ error: 'Hora fuera del horario del doctor' });

  const ocupado = citas.find(c => c.doctorId === doctorId && c.fecha === fecha && c.hora === hora);
  if (ocupado) return res.status(400).json({ error: 'Doctor ocupado en esa hora' });

  const nueva = {
    id: `C${(citas.length + 1).toString().padStart(3, '0')}`,
    pacienteId, doctorId, fecha, hora, motivo, estado: 'programada'
  };
  citas.push(nueva);
  writeJSON('citas.json', citas);
  res.status(201).json(nueva);
});

app.get('/citas', (req, res) => {
  let citas = readJSON('citas.json');
  const { fecha, estado } = req.query;
  if (fecha) citas = citas.filter(c => c.fecha === fecha);
  if (estado) citas = citas.filter(c => c.estado === estado);
  res.json(citas);
});

app.get('/citas/:id', (req, res) => {
  const cita = readJSON('citas.json').find(c => c.id === req.params.id);
  cita ? res.json(cita) : res.status(404).json({ error: 'Cita no encontrada' });
});

app.put('/citas/:id/cancelar', (req, res) => {
  const citas = readJSON('citas.json');
  const index = citas.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Cita no encontrada' });
  if (citas[index].estado !== 'programada') return res.status(400).json({ error: 'Solo se pueden cancelar citas programadas' });
  citas[index].estado = 'cancelada';
  writeJSON('citas.json', citas);
  res.json(citas[index]);
});

app.get('/citas/doctor/:doctorId', (req, res) => {
  const citas = readJSON('citas.json').filter(c => c.doctorId === req.params.doctorId);
  res.json(citas);
});

// ============================================================
// ESTADÍSTICAS
// ============================================================
app.get('/estadisticas/doctores', (req, res) => {
  const citas = readJSON('citas.json');
  const doctores = readJSON('doctores.json');
  const conteo = {};
  citas.forEach(c => conteo[c.doctorId] = (conteo[c.doctorId] || 0) + 1);
  const topId = Object.keys(conteo).reduce((a, b) => conteo[a] > conteo[b] ? a : b, null);
  const topDoctor = doctores.find(d => d.id === topId);
  res.json({ doctor: topDoctor, totalCitas: conteo[topId] || 0 });
});

app.get('/estadisticas/especialidades', (req, res) => {
  const citas = readJSON('citas.json');
  const doctores = readJSON('doctores.json');
  const conteo = {};
  citas.forEach(c => {
    const doc = doctores.find(d => d.id === c.doctorId);
    if (doc) conteo[doc.especialidad] = (conteo[doc.especialidad] || 0) + 1;
  });
  const top = Object.keys(conteo).reduce((a, b) => conteo[a] > conteo[b] ? a : b, null);
  res.json({ especialidad: top, totalCitas: conteo[top] || 0 });
});

// ============================================================
// DOCTORES DISPONIBLES
// ============================================================
app.get('/doctores/disponibles', (req, res) => {
  const { fecha, hora } = req.query;
  if (!fecha || !hora) return res.status(400).json({ error: 'Debe especificar fecha y hora' });

  const doctores = readJSON('doctores.json');
  const citas = readJSON('citas.json');

  const fechaCita = new Date(fecha);
  const diasSemana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const dia = diasSemana[fechaCita.getDay()];

  const disponibles = doctores.filter(d =>
    d.diasDisponibles.includes(dia) &&
    hora >= d.horarioInicio && hora <= d.horarioFin &&
    !citas.find(c => c.doctorId === d.id && c.fecha === fecha && c.hora === hora)
  );

  res.json(disponibles);
});

// ============================================================
// NOTIFICACIONES
// ============================================================
app.get('/notificaciones/proximas', (req, res) => {
  const citas = readJSON('citas.json');
  const ahora = new Date();
  const dentro24h = new Date(ahora.getTime() + 24 * 60 * 60 * 1000);

  const proximas = citas.filter(c => {
    const fechaHora = new Date(`${c.fecha}T${c.hora}`);
    return fechaHora > ahora && fechaHora <= dentro24h && c.estado === 'programada';
  });

  res.json(proximas);
});

// ============================================================
// SERVIDOR
// ============================================================
const PORT = 3000;
app.listen(PORT, () => console.log(`✅ API escuchando en http://localhost:${PORT}`));
