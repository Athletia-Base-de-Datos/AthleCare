use("AthleCare");

// 1: Alertas biometricas pendientes de atencion
db.registro_biometrico.aggregate([
  {
    $unwind: "$alertas"
  },
  {
    $match: {
      "alertas.estado_atencion": "PENDIENTE"
    }
  },
  {
    $project: {
      _id: 0,
      nombres: "$deportista.nombres",
      apellidos: "$deportista.apellidos",
      disciplina: "$deportista.disciplina",
      fecha_registro: 1,
      nivel_dolor: 1,
      hrv_ms: 1,
      tipo_alerta: "$alertas.tipo_alerta",
      nivel_riesgo: "$alertas.nivel_riesgo",
      mensaje: "$alertas.mensaje",
      fecha_emision: "$alertas.fecha_emision"
    }
  },
  {
    $sort: {
      fecha_emision: -1
    }
  }
]);

// 2: Total de ejercicios y series por categoría en protocolos activos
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
