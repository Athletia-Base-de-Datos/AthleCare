use("AthleCare");

// consulta 1: Promedio de sueño, esfuerzo y HRV por disciplina deportiva
db.registro_biometrico.aggregate([
  {
    $group: {
      _id: "$deportista.disciplina",
      total_registros: { $sum: 1 },
      promedio_horas_sueno: { $avg: "$horas_sueno" },
      promedio_rpe: { $avg: "$rpe" },
      promedio_hrv: { $avg: "$hrv_ms" }
    }
  },
  {
    $sort: {
      promedio_rpe: -1
    }
  }
]);


// consulta 2: Total de ejercicios y series por categoría en protocolos activos
db.lesion.aggregate([
  {
    $match: {
      "protocolo_rehabilitacion.estado": "ACTIVO"
    }
  },
  {
    $unwind: "$protocolo_rehabilitacion.fases"
  },
  {
    $unwind: "$protocolo_rehabilitacion.fases.ejercicios"
  },
  {
    $group: {
      _id: "$protocolo_rehabilitacion.fases.ejercicios.categoria",
      total_ejercicios: { $sum: 1 },
      total_series: { $sum: "$protocolo_rehabilitacion.fases.ejercicios.series" },
      descanso_promedio_seg: { $avg: "$protocolo_rehabilitacion.fases.ejercicios.descanso_segundos" }
    }
  },
  {
    $sort: {
      total_series: -1
    }
  }
]);
