// =========================================================
// AthleCare - Consultas no relacionales (MongoDB)
// Integrante: Navarro Castillo, Josue Uriel
// Base de datos: AthleCare
// =========================================================

use("AthleCare");

// ---------------------------------------------------------
// Consulta 1: Días de riesgo
// Propósito: encontrar registros con menos de 7 horas de sueño y además
// dolor >= 4 o RPE >= 8, con su carga interna y cantidad de alertas.
// ---------------------------------------------------------
db.registro_biometrico.aggregate([
  { $match: {
      horas_sueno: { $lt: 7 },
      $or: [ { nivel_dolor: { $gte: 4 } }, { rpe: { $gte: 8 } } ]
  } },
  { $addFields: {
      carga_interna: { $multiply: ["$rpe", { $ifNull: ["$duracion_sesion_min", 0] }] },
      total_alertas: { $size: "$alertas" }
  } },
  { $project: {
      _id: 0,
      deportista: { $concat: ["$deportista.nombres", " ", "$deportista.apellidos"] },
      categoria: "$deportista.categoria",
      fecha_registro: 1, rpe: 1, duracion_sesion_min: 1, carga_interna: 1,
      horas_sueno: 1, calidad_sueno: 1, nivel_dolor: 1, hrv_ms: 1,
      frecuencia_cardiaca_reposo: 1, total_alertas: 1
  } },
  { $sort: { carga_interna: -1, fecha_registro: -1 } }
]);

// ---------------------------------------------------------
// Consulta 2: Caída de la HRV respecto al promedio del deportista
// Propósito: encontrar los días en que la HRV de cada deportista cayó 10% o
// más por debajo de su propio promedio, junto con su FC en reposo y su RPE.
// ---------------------------------------------------------
db.registro_biometrico.aggregate([
  { $match: { hrv_ms: { $ne: null } } },
  { $group: {
      _id: "$id_deportista",
      deportista: { $first: { $concat: ["$deportista.nombres", " ", "$deportista.apellidos"] } },
      hrv_promedio: { $avg: "$hrv_ms" },
      registros: { $push: {
        fecha: "$fecha_registro", hrv: "$hrv_ms",
        fc: "$frecuencia_cardiaca_reposo", rpe: "$rpe" } }
  } },
  { $unwind: "$registros" },
  { $addFields: {
      variacion_pct: { $round: [ { $multiply: [ { $divide: [
        { $subtract: ["$registros.hrv", "$hrv_promedio"] }, "$hrv_promedio" ] }, 100 ] }, 1 ] }
  } },
  { $match: { variacion_pct: { $lte: -10 } } },
  { $project: {
      _id: 0,
      deportista: 1,
      fecha_registro: "$registros.fecha",
      hrv_ms: "$registros.hrv",
      hrv_promedio: { $round: ["$hrv_promedio", 1] },
      variacion_pct: 1,
      frecuencia_cardiaca_reposo: "$registros.fc",
      rpe: "$registros.rpe"
  } },
  { $sort: { variacion_pct: 1 } }
]);// Consultas NoSQL - Josue
