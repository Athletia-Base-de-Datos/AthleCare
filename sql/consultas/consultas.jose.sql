/* =========================================================
   AthleCare - Consultas relacionales (SQL Server)
   Integrante: Navarro Castillo, Josue Uriel
   Base de datos: athlecare
   ========================================================= */

USE athlecare;
GO

/* ---------------------------------------------------------
   Consulta 1: Deportistas con lesiones repetidas en la misma zona
   Propósito: listar a los deportistas con dos o más lesiones en la misma
   zona y lado, o con lesiones marcadas como recidiva.
   --------------------------------------------------------- */
SELECT
    u.nombres + ' ' + u.apellidos AS deportista,
    l.zona_corporal,
    l.lateralidad,
    COUNT(*) AS total_lesiones,
    SUM(CASE WHEN l.es_recidiva = 1 THEN 1 ELSE 0 END) AS recidivas_registradas,
    MIN(l.fecha_lesion) AS primera_lesion,
    MAX(l.fecha_lesion) AS ultima_lesion,
    DATEDIFF(DAY, MIN(l.fecha_lesion), MAX(l.fecha_lesion)) AS dias_entre_lesiones,
    CASE WHEN SUM(CASE WHEN l.gravedad = 'SEVERA' THEN 1 ELSE 0 END) > 0 THEN 'SI' ELSE 'NO' END AS tuvo_lesion_severa
FROM dbo.lesion AS l
INNER JOIN dbo.deportista AS d ON d.id_deportista = l.id_deportista
INNER JOIN dbo.usuario AS u ON u.id_usuario = d.id_usuario
GROUP BY l.id_deportista, u.nombres, u.apellidos, l.zona_corporal, l.lateralidad
HAVING COUNT(*) >= 2
    OR SUM(CASE WHEN l.es_recidiva = 1 THEN 1 ELSE 0 END) >= 1
ORDER BY total_lesiones DESC, dias_entre_lesiones ASC;
GO

/* ---------------------------------------------------------
   Consulta 2: Adherencia al registro diario (procedimiento almacenado)
   Propósito: mostrar por deportista activo su último registro, días sin
   registrar, registros en los últimos 14 días y porcentaje de cumplimiento.
   --------------------------------------------------------- */
CREATE OR ALTER PROCEDURE dbo.usp_adherencia_registro_diario
    @dias INT = 14
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @fecha_corte DATE = (SELECT MAX(fecha_registro) FROM dbo.registro_biometrico);

    SELECT
        u.nombres + ' ' + u.apellidos AS deportista,
        di.nombre AS disciplina,
        ult.ultimo_registro,
        DATEDIFF(DAY, ult.ultimo_registro, @fecha_corte) AS dias_sin_registrar,
        COUNT(rb.id_registro_biometrico) AS registros_en_periodo,
        CAST(100.0 * COUNT(rb.id_registro_biometrico) / @dias AS DECIMAL(5,2)) AS porcentaje_adherencia
    FROM dbo.deportista AS d
    INNER JOIN dbo.usuario AS u ON u.id_usuario = d.id_usuario
    INNER JOIN dbo.disciplina AS di ON di.id_disciplina = d.id_disciplina
    LEFT JOIN dbo.registro_biometrico AS rb
        ON rb.id_deportista = d.id_deportista
        AND rb.fecha_registro > DATEADD(DAY, -@dias, @fecha_corte)
    OUTER APPLY (SELECT MAX(r2.fecha_registro) AS ultimo_registro
                 FROM dbo.registro_biometrico AS r2
                 WHERE r2.id_deportista = d.id_deportista) AS ult
    WHERE u.estado = 'ACTIVO'
    GROUP BY d.id_deportista, u.nombres, u.apellidos, di.nombre, ult.ultimo_registro
    ORDER BY porcentaje_adherencia ASC, dias_sin_registrar DESC;
END;
GO

EXEC dbo.usp_adherencia_registro_diario @dias = 14;
GO

/* ---------------------------------------------------------
   Consulta 3: Tiempo de atención de alertas por especialista
   Propósito: calcular alertas atendidas, alertas de riesgo alto o crítico y
   minutos promedio y máximo entre la emisión y la atención.
   --------------------------------------------------------- */
SELECT
    u.nombres + ' ' + u.apellidos AS especialista,
    e.especialidad,
    COUNT(*) AS alertas_atendidas,
    SUM(CASE WHEN a.nivel_riesgo IN ('ALTO','CRITICO') THEN 1 ELSE 0 END) AS alertas_alto_riesgo,
    CAST(AVG(CAST(DATEDIFF(MINUTE, a.fecha_emision, a.fecha_atencion) AS DECIMAL(10,2))) AS DECIMAL(10,2)) AS minutos_promedio_atencion,
    MAX(DATEDIFF(MINUTE, a.fecha_emision, a.fecha_atencion)) AS minutos_maximo_atencion
FROM dbo.alerta AS a
INNER JOIN dbo.especialista AS e ON e.id_especialista = a.id_especialista
INNER JOIN dbo.usuario AS u ON u.id_usuario = e.id_usuario
WHERE a.estado_atencion = 'ATENDIDA'
GROUP BY e.id_especialista, u.nombres, u.apellidos, e.especialidad
ORDER BY minutos_promedio_atencion DESC;
GO
