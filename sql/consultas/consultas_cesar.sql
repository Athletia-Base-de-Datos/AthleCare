'Consulta 1: Especialistas afiliados a Athlecare'
select u.nombres, u.apellidos, e.especialidad, i.nombre as institucion,
    count(a.id_deportista) as 'Nro de deportistas'
from dbo.especialista e
inner join dbo.usuario u
    on e.id_usuario = u.id_usuario
inner join dbo.institucion i
    on e.id_institucion = i.id_institucion
left join dbo.asignacion_especialista a
    on e.id_especialista = a.id_especialista
group by u.nombres, u.apellidos, e.especialidad, i.nombre;

'Consulta 2: Ejercicios por fase de rehabilitación'

select
    p.nombre as protocolo,
    f.nombre as fase,
    f.numero_fase,
    e.nombre as ejercicio,
    e.categoria,
    fe.orden,
    fe.series,
    isnull(fe.repeticiones, 0) as repeticiones,
    fe.duracion_segundos,
    fe.descanso_segundos,
    fe.carga_recomendada
from dbo.fase_ejercicio fe
inner join dbo.fase_rehabilitacion f
    on fe.id_fase_rehabilitacion = f.id_fase_rehabilitacion
inner join dbo.protocolo_rehabilitacion p
    on f.id_protocolo_rehabilitacion = p.id_protocolo_rehabilitacion
inner join dbo.ejercicio e
    on fe.id_ejercicio = e.id_ejercicio
order by
    p.nombre,
    f.numero_fase,
    fe.orden;

'Consulta 3: Resultados de evaluaciones de retorno'

select
    u.nombres,
    u.apellidos,
    p.nombre as protocolo,
    l.tipo_lesion,
    e.especialidad,
    er.fecha_evaluacion,
    er.puntaje,
    er.resultado,
    er.observaciones
from dbo.evaluacion_retorno er
inner join dbo.protocolo_rehabilitacion p
    on er.id_protocolo_rehabilitacion = p.id_protocolo_rehabilitacion
inner join dbo.lesion l
    on p.id_lesion = l.id_lesion
inner join dbo.deportista d
    on l.id_deportista = d.id_deportista
inner join dbo.usuario u
    on d.id_usuario = u.id_usuario
inner join dbo.especialista e
    on er.id_especialista = e.id_especialista
order by er.fecha_evaluacion desc;
