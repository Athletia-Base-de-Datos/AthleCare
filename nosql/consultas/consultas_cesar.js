'Consulta 1: Alertas biométricas pendientes de atención'

db.registro_biometrico.find(
    {
        "alertas.estado_atencion": "PENDIENTE"
    },
    {
        _id: 0,
        id_registro_biometrico: 1,
        deportista: 1,
        fecha_registro: 1,
        alertas: {
            $elemMatch: {
                estado_atencion: "PENDIENTE"
            }
        }
    }
);

'Consulta 2: Lesiones con evaluaciones de retorno registradas'

db.lesion.find(
    {
        "evaluaciones_retorno.0": {
            $exists: true
        }
    },
    {
        _id: 0,
        id_lesion: 1,
        deportista: 1,
        especialista_responsable: 1,
        zona_corporal: 1,
        tipo_lesion: 1,
        estado: 1,
        evaluaciones_retorno: 1
    }
);
