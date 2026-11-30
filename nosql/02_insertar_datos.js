use("AthleCare");

db.registro_biometrico.insertMany([
  {
    id_registro_biometrico: 1,
    id_deportista: 1,
    deportista: {
      nombres: "Diego",
      apellidos: "Saavedra",
      disciplina: "Fútbol",
      institucion: "Club Deportivo San Isidro",
      categoria: "Sub-20"
    },
    fecha_registro: new Date("2026-11-18T00:00:00Z"),
    rpe: 7,
    duracion_sesion_min: 75,
    horas_sueno: 7.5,
    calidad_sueno: 4,
    nivel_dolor: 2,
    hrv_ms: 68.0,
    frecuencia_cardiaca_reposo: 56,
    alertas: [
      {
        id_alerta: 1,
        id_especialista: null,
        tipo_alerta: "DOLOR",
        nivel_riesgo: "MEDIO",
        mensaje: "Molestia leve reportada tras sesión de entrenamiento.",
        fecha_emision: new Date("2026-11-18T18:30:00Z"),
        estado_atencion: "PENDIENTE",
        fecha_atencion: null
      }
    ]
  },
  {
    id_registro_biometrico: 2,
    id_deportista: 1,
    deportista: {
      nombres: "Diego",
      apellidos: "Saavedra",
      disciplina: "Fútbol",
      institucion: "Club Deportivo San Isidro",
      categoria: "Sub-20"
    },
    fecha_registro: new Date("2026-11-22T00:00:00Z"),
    rpe: 8,
    duracion_sesion_min: 60,
    horas_sueno: 6.0,
    calidad_sueno: 3,
    nivel_dolor: 4,
    hrv_ms: 54.0,
    frecuencia_cardiaca_reposo: 61,
    alertas: [
      {
        id_alerta: 2,
        id_especialista: 1,
        tipo_alerta: "CARGA",
        nivel_riesgo: "ALTO",
        mensaje: "Carga interna elevada con reducción de HRV y molestia de rodilla.",
        fecha_emision: new Date("2026-11-22T17:15:00Z"),
        estado_atencion: "ATENDIDA",
        fecha_atencion: new Date("2026-11-22T19:00:00Z")
      }
    ]
  }
]);

db.lesion.insertMany([
  {
    id_lesion: 1,
    id_deportista: 1,
    id_especialista: 1,
    deportista: {
      nombres: "Diego",
      apellidos: "Saavedra",
      disciplina: "Fútbol",
      posicion: "Mediocampista"
    },
    especialista_responsable: {
      nombres: "Camila",
      apellidos: "Torres",
      especialidad: "FISIOTERAPEUTA"
    },
    zona_corporal: "Rodilla",
    lateralidad: "DERECHA",
    tipo_lesion: "Tendinopatía rotuliana",
    gravedad: "MODERADA",
    fecha_lesion: new Date("2026-11-10T00:00:00Z"),
    es_recidiva: false,
    estado: "EN_REHABILITACION",
    descripcion: "Dolor progresivo al cargar.",
    protocolo_rehabilitacion: {
      id_protocolo_rehabilitacion: 1,
      nombre: "Protocolo Rodilla Fase Inicial",
      objetivo: "Reducir dolor e inflamación y recuperar rango de movimiento",
      fecha_inicio: new Date("2026-11-11T00:00:00Z"),
      fecha_estimada_fin: new Date("2026-12-10T00:00:00Z"),
      estado: "ACTIVO",
      fases: [
        {
          id_fase_rehabilitacion: 1,
          numero_fase: 1,
          nombre: "Control de síntomas y movilidad",
          descripcion: "Ejercicios isométricos y movilidad articular sin dolor",
          duracion_estimada_dias: 14,
          estado: "EN_CURSO",
          ejercicios: [
            {
              id_ejercicio: 1,
              nombre: "Isométrico de cuádriceps en pared",
              categoria: "ISOMETRICO",
              orden: 1,
              series: 4,
              repeticiones: null,
              duracion_segundos: 45,
              descanso_segundos: 60,
              carga_recomendada: "Peso corporal"
            }
          ]
        }
      ]
    },
    evaluaciones_retorno: [
      {
        id_evaluacion_retorno: 1,
        id_especialista: 1,
        fecha_evaluacion: new Date("2026-11-19T00:00:00Z"),
        puntaje: 75.0,
        resultado: "RETORNO_PROGRESIVO",
        observaciones: "Buena tolerancia a cargas controladas."
      }
    ]
  }
]);
