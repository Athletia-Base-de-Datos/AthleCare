
// consulta 1: Historial biométrico del deportista
db.registro_biometrico.find(
  { id_deportista: 1 },
  {
    _id: 0,
    id_registro_biometrico: 1,
    deportista: 1,
    fecha_registro: 1,
    rpe: 1,
    duracion_sesion_min: 1,
    horas_sueno: 1,
    calidad_sueno: 1,
    nivel_dolor: 1,
    hrv_ms: 1,
    frecuencia_cardiaca_reposo: 1
  }
).sort({ fecha_registro: -1 });


// consulta 2: Protocolos de rehabilitación activos
db.lesion.aggregate([
  {
    $match: {
      "protocolo_rehabilitacion.estado": "ACTIVO"
    }
  },
  {
    $project: {
      _id: 0,
      deportista: 1,
      zona_corporal: 1,
      tipo_lesion: 1,
      gravedad: 1,
      protocolo: "$protocolo_rehabilitacion.nombre",
      objetivo: "$protocolo_rehabilitacion.objetivo",
      fases: "$protocolo_rehabilitacion.fases"
    }
  }
]);


