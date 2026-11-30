use("AthleCare");

db.createCollection("registro_biometrico", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "id_registro_biometrico",
        "id_deportista",
        "deportista",
        "fecha_registro",
        "rpe",
        "horas_sueno",
        "calidad_sueno",
        "nivel_dolor",
        "alertas"
      ],
      properties: {
        id_registro_biometrico: { bsonType: "int", minimum: 1 },
        id_deportista: { bsonType: "int", minimum: 1 },
        deportista: {
          bsonType: "object",
          required: ["nombres", "apellidos", "disciplina", "institucion"],
          properties: {
            nombres: { bsonType: "string" },
            apellidos: { bsonType: "string" },
            disciplina: { bsonType: "string" },
            institucion: { bsonType: "string" },
            categoria: { bsonType: ["string", "null"] }
          }
        },
        fecha_registro: { bsonType: "date" },
        rpe: { bsonType: "int", minimum: 0, maximum: 10 },
        duracion_sesion_min: { bsonType: ["int", "null"], minimum: 0 },
        horas_sueno: { bsonType: ["double", "int"], minimum: 0, maximum: 24 },
        calidad_sueno: { bsonType: "int", minimum: 1, maximum: 5 },
        nivel_dolor: { bsonType: "int", minimum: 0, maximum: 10 },
        hrv_ms: { bsonType: ["double", "int", "null"] },
        frecuencia_cardiaca_reposo: { bsonType: ["int", "null"], minimum: 25, maximum: 220 },
        alertas: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["id_alerta", "tipo_alerta", "nivel_riesgo", "mensaje", "fecha_emision", "estado_atencion"],
            properties: {
              id_alerta: { bsonType: "int", minimum: 1 },
              id_especialista: { bsonType: ["int", "null"] },
              tipo_alerta: { enum: ["FATIGA", "SUENO", "DOLOR", "CARGA"] },
              nivel_riesgo: { enum: ["BAJO", "MEDIO", "ALTO", "CRITICO"] },
              mensaje: { bsonType: "string" },
              fecha_emision: { bsonType: "date" },
              estado_atencion: { enum: ["PENDIENTE", "ATENDIDA"] },
              fecha_atencion: { bsonType: ["date", "null"] }
            }
          }
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

db.createCollection("lesion", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "id_lesion",
        "id_deportista",
        "id_especialista",
        "deportista",
        "zona_corporal",
        "lateralidad",
        "tipo_lesion",
        "gravedad",
        "fecha_lesion",
        "es_recidiva",
        "estado",
        "protocolo_rehabilitacion",
        "evaluaciones_retorno"
      ],
      properties: {
        id_lesion: { bsonType: "int", minimum: 1 },
        id_deportista: { bsonType: "int", minimum: 1 },
        id_especialista: { bsonType: "int", minimum: 1 },
        deportista: {
          bsonType: "object",
          required: ["nombres", "apellidos", "disciplina"],
          properties: {
            nombres: { bsonType: "string" },
            apellidos: { bsonType: "string" },
            disciplina: { bsonType: "string" },
            posicion: { bsonType: ["string", "null"] }
          }
        },
        especialista_responsable: {
          bsonType: "object",
          required: ["nombres", "apellidos", "especialidad"],
          properties: {
            nombres: { bsonType: "string" },
            apellidos: { bsonType: "string" },
            especialidad: { enum: ["ENTRENADOR", "PREPARADOR_FISICO", "FISIOTERAPEUTA", "MEDICO_DEPORTOLOGO"] }
          }
        },
        zona_corporal: { bsonType: "string" },
        lateralidad: { enum: ["IZQUIERDA", "DERECHA", "BILATERAL", "NO_APLICA"] },
        tipo_lesion: { bsonType: "string" },
        gravedad: { enum: ["LEVE", "MODERADA", "SEVERA"] },
        fecha_lesion: { bsonType: "date" },
        es_recidiva: { bsonType: "bool" },
        estado: { enum: ["ACTIVA", "EN_REHABILITACION", "ALTA"] },
        descripcion: { bsonType: ["string", "null"] },
        protocolo_rehabilitacion: {
          bsonType: "object",
          required: ["id_protocolo_rehabilitacion", "nombre", "objetivo", "fecha_inicio", "estado", "fases"],
          properties: {
            id_protocolo_rehabilitacion: { bsonType: "int", minimum: 1 },
            nombre: { bsonType: "string" },
            objetivo: { bsonType: "string" },
            fecha_inicio: { bsonType: "date" },
            fecha_estimada_fin: { bsonType: ["date", "null"] },
            estado: { enum: ["ACTIVO", "FINALIZADO", "SUSPENDIDO"] },
            fases: {
              bsonType: "array",
              items: {
                bsonType: "object",
                required: ["id_fase_rehabilitacion", "numero_fase", "nombre", "estado", "ejercicios"],
                properties: {
                  id_fase_rehabilitacion: { bsonType: "int", minimum: 1 },
                  numero_fase: { bsonType: "int", minimum: 1 },
                  nombre: { bsonType: "string" },
                  descripcion: { bsonType: ["string", "null"] },
                  duracion_estimada_dias: { bsonType: ["int", "null"] },
                  estado: { enum: ["PENDIENTE", "EN_CURSO", "COMPLETADA"] },
                  ejercicios: {
                    bsonType: "array",
                    items: {
                      bsonType: "object",
                      required: ["id_ejercicio", "nombre", "categoria", "orden", "series", "descanso_segundos"],
                      properties: {
                        id_ejercicio: { bsonType: "int", minimum: 1 },
                        nombre: { bsonType: "string" },
                        categoria: { enum: ["MOVILIDAD", "FUERZA", "ISOMETRICO", "PROPIOCEPCION", "RESISTENCIA"] },
                        orden: { bsonType: "int", minimum: 1 },
                        series: { bsonType: "int", minimum: 1 },
                        repeticiones: { bsonType: ["int", "null"] },
                        duracion_segundos: { bsonType: ["int", "null"] },
                        descanso_segundos: { bsonType: "int", minimum: 0 },
                        carga_recomendada: { bsonType: ["string", "null"] }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        evaluaciones_retorno: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["id_evaluacion_retorno", "id_especialista", "fecha_evaluacion", "resultado"],
            properties: {
              id_evaluacion_retorno: { bsonType: "int", minimum: 1 },
              id_especialista: { bsonType: "int", minimum: 1 },
              fecha_evaluacion: { bsonType: "date" },
              puntaje: { bsonType: ["double", "int", "null"], minimum: 0, maximum: 100 },
              resultado: { enum: ["APTO", "RETORNO_PROGRESIVO", "NO_APTO"] },
              observaciones: { bsonType: ["string", "null"] }
            }
          }
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});
