USE AthleCare;
GO

SELECT
    disc.nombre AS disciplina,
    inst.nombre AS institucion,
    l.zona_corporal,
    l.gravedad,
    COUNT(l.id_lesion) AS total_lesiones,
    COUNT(pr.id_protocolo_rehabilitacion) AS total_protocolos
FROM dbo.lesion l
INNER JOIN dbo.deportista d
    ON l.id_deportista = d.id_deportista
INNER JOIN dbo.disciplina disc
    ON d.id_disciplina = disc.id_disciplina
INNER JOIN dbo.institucion inst
    ON d.id_institucion = inst.id_institucion
LEFT JOIN dbo.protocolo_rehabilitacion pr
    ON l.id_lesion = pr.id_lesion
GROUP BY
    disc.nombre,
    inst.nombre,
    l.zona_corporal,
    l.gravedad
ORDER BY total_lesiones DESC;
GO

SELECT
    u.nombres + ' ' + u.apellidos AS deportista,
    disc.nombre AS disciplina,
    rb.nivel_dolor,
    rb.rpe,
    a.tipo_alerta,
    a.nivel_riesgo,
    a.mensaje,
    a.fecha_emision
FROM dbo.alerta a
INNER JOIN dbo.registro_biometrico rb
    ON a.id_registro_biometrico = rb.id_registro_biometrico
INNER JOIN dbo.deportista d
    ON rb.id_deportista = d.id_deportista
INNER JOIN dbo.usuario u
    ON d.id_usuario = u.id_usuario
INNER JOIN dbo.disciplina disc
    ON d.id_disciplina = disc.id_disciplina
WHERE a.estado_atencion = 'PENDIENTE'
ORDER BY a.fecha_emision DESC;
GO

SELECT
    u.nombres + ' ' + u.apellidos AS especialista,
    e.especialidad,
    i.nombre AS institucion,
    er.resultado,
    COUNT(er.id_evaluacion_retorno) AS total_evaluaciones,
    ISNULL(ROUND(AVG(CAST(er.puntaje AS FLOAT)), 2), 0) AS promedio_puntaje
FROM dbo.evaluacion_retorno er
INNER JOIN dbo.especialista e
    ON er.id_especialista = e.id_especialista
INNER JOIN dbo.usuario u
    ON e.id_usuario = u.id_usuario
INNER JOIN dbo.institucion i
    ON e.id_institucion = i.id_institucion
GROUP BY
    u.nombres,
    u.apellidos,
    e.especialidad,
    i.nombre,
    er.resultado
ORDER BY promedio_puntaje DESC;
GO
