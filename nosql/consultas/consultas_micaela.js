use("AthleCare");

db.registro_biometrico.aggregate([
  {
    $unwind: "$alertas"
  },
  {
    $group: {
      _id: "$alertas.tipo_alerta",
      total_alertas: { $sum: 1 },
      pendientes: {
        $sum: { $cond: [{ $eq: ["$alertas.estado_atencion", "PENDIENTE"] }, 1, 0] }
      },
      atendidas: {
        $sum: { $cond: [{ $eq: ["$alertas.estado_atencion", "ATENDIDA"] }, 1, 0] }
      },
      riesgo_alto_o_critico: {
        $sum: { $cond: [{ $in: ["$alertas.nivel_riesgo", ["ALTO", "CRITICO"]] }, 1, 0] }
      },
      promedio_dolor: { $avg: "$nivel_dolor" },
      deportistas: {
        $addToSet: { $concat: ["$deportista.nombres", " ", "$deportista.apellidos"] }
      }
    }
  },
  {
    $sort: {
      pendientes: -1,
      total_alertas: -1
    }
  }
]);


db.lesion.aggregate([
  {
    $unwind: "$evaluaciones_retorno"
  },
  {
    $project: {
      _id: 0,
      deportista: { $concat: ["$deportista.nombres", " ", "$deportista.apellidos"] },
      disciplina: "$deportista.disciplina",
      lesion: "$tipo_lesion",
      zona_corporal: 1,
      gravedad: 1,
      es_recidiva: 1,
      protocolo: "$protocolo_rehabilitacion.nombre",
      fecha_evaluacion: "$evaluaciones_retorno.fecha_evaluacion",
      dias_desde_lesion: {
        $dateDiff: {
          startDate: "$fecha_lesion",
          endDate: "$evaluaciones_retorno.fecha_evaluacion",
          unit: "day"
        }
      },
      puntaje: "$evaluaciones_retorno.puntaje",
      resultado: "$evaluaciones_retorno.resultado"
    }
  },
  {
    $sort: {
      fecha_evaluacion: -1
    }
  }
]);

