USE AthleCare;
GO

SELECT
    ud.nombres + ' ' + ud.apellidos AS deportista,
    disc.nombre AS disciplina,
    ue.nombres + ' ' + ue.apellidos AS especialista,
    e.especialidad,
    inst.nombre AS institucion_especialista,
    ae.fecha_inicio,
    DATEDIFF(DAY, ae.fecha_inicio, CAST(GETDATE() AS DATE)) AS dias_asignado
FROM dbo.asignacion_especialista ae
INNER JOIN dbo.deportista d
    ON ae.id_deportista = d.id_deportista
INNER JOIN dbo.usuario ud
    ON d.id_usuario = ud.id_usuario
INNER JOIN dbo.disciplina disc
    ON d.id_disciplina = disc.id_disciplina
INNER JOIN dbo.especialista e
    ON ae.id_especialista = e.id_especialista
INNER JOIN dbo.usuario ue
    ON e.id_usuario = ue.id_usuario
INNER JOIN dbo.institucion inst
    ON e.id_institucion = inst.id_institucion
WHERE ae.fecha_fin IS NULL
  AND ud.estado = 'ACTIVO'
ORDER BY deportista, e.especialidad;
GO

SELECT
    pr.nombre AS protocolo,
    u.nombres + ' ' + u.apellidos AS deportista,
    l.tipo_lesion,
    l.lateralidad,
    COUNT(f.id_fase_rehabilitacion) AS total_fases,
    SUM(CASE WHEN f.estado = 'COMPLETADA' THEN 1 ELSE 0 END) AS fases_completadas,
    SUM(CASE WHEN f.estado = 'EN_CURSO' THEN 1 ELSE 0 END) AS fases_en_curso,
    CAST(100.0 * SUM(CASE WHEN f.estado = 'COMPLETADA' THEN 1 ELSE 0 END)
        / NULLIF(COUNT(f.id_fase_rehabilitacion), 0) AS DECIMAL(5,2)) AS porcentaje_avance,
    ISNULL(SUM(f.duracion_estimada_dias), 0) AS dias_estimados_totales
FROM dbo.protocolo_rehabilitacion pr
INNER JOIN dbo.lesion l
    ON pr.id_lesion = l.id_lesion
INNER JOIN dbo.deportista d
    ON l.id_deportista = d.id_deportista
INNER JOIN dbo.usuario u
    ON d.id_usuario = u.id_usuario
LEFT JOIN dbo.fase_rehabilitacion f
    ON pr.id_protocolo_rehabilitacion = f.id_protocolo_rehabilitacion
WHERE pr.estado = 'ACTIVO'
GROUP BY
    pr.nombre,
    u.nombres,
    u.apellidos,
    l.tipo_lesion,
    l.lateralidad
ORDER BY porcentaje_avance ASC;
GO

SELECT
    ej.nombre AS ejercicio,
    ej.categoria,
    COUNT(fe.id_fase_rehabilitacion) AS veces_prescrito,
    COUNT(DISTINCT f.id_protocolo_rehabilitacion) AS protocolos_que_lo_usan,
    ISNULL(SUM(fe.series), 0) AS total_series,
    ISNULL(ROUND(AVG(CAST(fe.descanso_segundos AS FLOAT)), 1), 0) AS promedio_descanso_seg
FROM dbo.ejercicio ej
LEFT JOIN dbo.fase_ejercicio fe
    ON ej.id_ejercicio = fe.id_ejercicio
LEFT JOIN dbo.fase_rehabilitacion f
    ON fe.id_fase_rehabilitacion = f.id_fase_rehabilitacion
GROUP BY
    ej.nombre,
    ej.categoria
ORDER BY veces_prescrito DESC, ej.categoria;
GO
