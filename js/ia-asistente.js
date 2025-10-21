// ia-asistente.js - Sistema de IA para SENA Califica
class AsistenteIA {
    constructor() {
        this.modeloEntrenado = false;
        this.historial = [];
    }

    // Analizar datos de ficha y detectar patrones
    analizarFicha(datosFicha) {
        const analisis = {
            riesgoAcademico: this.predecirRiesgoAcademico(datosFicha),
            recomendaciones: this.generarRecomendaciones(datosFicha),
            alertas: this.detectarAlertas(datosFicha),
            tendencias: this.analizarTendencias(datosFicha),
            calidadDatos: this.evaluarCalidadDatos(datosFicha)
        };

        this.guardarAnalisis(analisis);
        return analisis;
    }

    // Predecir estudiantes en riesgo académico
    predecirRiesgoAcademico(datosFicha) {
        const estudiantesRiesgo = [];
        const umbralRiesgo = 3.0; // Calificación mínima
        
        datosFicha.estudiantes.forEach(estudiante => {
            const promedio = this.calcularPromedio(estudiante.calificaciones);
            const asistencias = this.calcularPorcentajeAsistencia(estudiante.asistencias);
            
            if (promedio < umbralRiesgo || asistencias < 75) {
                estudiantesRiesgo.push({
                    nombre: estudiante.nombre,
                    promedio: promedio,
                    asistencia: asistencias,
                    riesgo: promedio < umbralRiesgo ? 'ACADÉMICO' : 'ASISTENCIA',
                    nivel: this.calcularNivelRiesgo(promedio, asistencias)
                });
            }
        });

        return estudiantesRiesgo;
    }

    // Generar recomendaciones personalizadas
    generarRecomendaciones(datosFicha) {
        const recomendaciones = [];
        const analisis = this.analizarFicha(datosFicha);

        // Recomendaciones basadas en riesgo académico
        if (analisis.riesgoAcademico.length > 0) {
            recomendaciones.push({
                tipo: 'APOYO_ACADEMICO',
                prioridad: 'ALTA',
                mensaje: `Se recomienda implementar tutorías para ${analisis.riesgoAcademico.length} estudiantes en riesgo`,
                accion: 'Programar sesiones de refuerzo'
            });
        }

        // Recomendaciones basadas en asistencia
        const bajaAsistencia = datosFicha.estudiantes.filter(e => 
            this.calcularPorcentajeAsistencia(e.asistencias) < 80
        ).length;

        if (bajaAsistencia > 0) {
            recomendaciones.push({
                tipo: 'SEGUIMIENTO_ASISTENCIA',
                prioridad: 'MEDIA',
                mensaje: `${bajaAsistencia} estudiantes tienen baja asistencia`,
                accion: 'Contactar a estudiantes y registrar causas'
            });
        }

        // Recomendaciones basadas en rendimiento grupal
        const promedioGeneral = this.calcularPromedioGeneral(datosFicha);
        if (promedioGeneral < 3.5) {
            recomendaciones.push({
                tipo: 'MEJORA_METODOLOGICA',
                prioridad: 'MEDIA',
                mensaje: 'El promedio general sugiere revisar estrategias de enseñanza',
                accion: 'Evaluar metodologías y materiales'
            });
        }

        return recomendaciones;
    }

    // Detectar alertas tempranas
    detectarAlertas(datosFicha) {
        const alertas = [];
        const fechaActual = new Date();
        const umbralAlerta = 7; // Días para alertas

        // Alertas de fechas límite
        datosFicha.entregas.forEach(entrega => {
            const diasRestantes = this.calcularDiasDiferencia(fechaActual, new Date(entrega.fechaLimite));
            if (diasRestantes <= umbralAlerta && diasRestantes >= 0) {
                alertas.push({
                    tipo: 'FECHA_LIMITE',
                    severidad: diasRestantes <= 3 ? 'ALTA' : 'MEDIA',
                    mensaje: `Entrega "${entrega.nombre}" vence en ${diasRestantes} días`,
                    fecha: entrega.fechaLimite
                });
            }
        });

        // Alertas de datos inconsistentes
        if (this.detectarInconsistencias(datosFicha)) {
            alertas.push({
                tipo: 'INCONSISTENCIA_DATOS',
                severidad: 'MEDIA',
                mensaje: 'Se detectaron posibles inconsistencias en los datos',
                accion: 'Revisar integridad de la información'
            });
        }

        return alertas;
    }

    // Analizar tendencias de rendimiento
    analizarTendencias(datosFicha) {
        const tendencias = {
            rendimiento: this.analizarTendenciaRendimiento(datosFicha),
            asistencia: this.analizarTendenciaAsistencia(datosFicha),
            participacion: this.analizarTendenciaParticipacion(datosFicha)
        };

        return tendencias;
    }

    // Métodos de utilidad
    calcularPromedio(calificaciones) {
        if (!calificaciones || calificaciones.length === 0) return 0;
        const suma = calificaciones.reduce((acc, curr) => acc + curr, 0);
        return parseFloat((suma / calificaciones.length).toFixed(2));
    }

    calcularPorcentajeAsistencia(asistencias) {
        if (!asistencias || asistencias.total === 0) return 0;
        return parseFloat(((asistencias.presente / asistencias.total) * 100).toFixed(2));
    }

    calcularNivelRiesgo(promedio, asistencia) {
        if (promedio < 2.5 || asistencia < 60) return 'CRÍTICO';
        if (promedio < 3.0 || asistencia < 75) return 'ALTO';
        return 'MODERADO';
    }

    calcularPromedioGeneral(datosFicha) {
        const promedios = datosFicha.estudiantes.map(e => 
            this.calcularPromedio(e.calificaciones)
        ).filter(p => p > 0);

        if (promedios.length === 0) return 0;
        return parseFloat((
            promedios.reduce((acc, curr) => acc + curr, 0) / promedios.length
        ).toFixed(2));
    }

    calcularDiasDiferencia(fecha1, fecha2) {
        const diffTime = Math.abs(fecha2 - fecha1);
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }

    detectarInconsistencias(datosFicha) {
        // Detectar calificaciones fuera de rango
        const calificacionesInvalidas = datosFicha.estudiantes.some(estudiante =>
            estudiante.calificaciones.some(cal => cal < 0 || cal > 5)
        );

        // Detectar asistencia mayor al 100%
        const asistenciaInvalida = datosFicha.estudiantes.some(estudiante =>
            estudiante.asistencias.presente > estudiante.asistencias.total
        );

        return calificacionesInvalidas || asistenciaInvalida;
    }

    analizarTendenciaRendimiento(datosFicha) {
        const periodos = this.agruparPorPeriodo(datosFicha);
        const tendencia = this.calcularTendencia(periodos.map(p => p.promedio));
        
        return {
            direccion: tendencia > 0 ? 'MEJORANDO' : tendencia < 0 ? 'BAJANDO' : 'ESTABLE',
            magnitud: Math.abs(tendencia),
            confianza: 0.85
        };
    }

    // Guardar análisis en el historial
    guardarAnalisis(analisis) {
        this.historial.push({
            timestamp: new Date().toISOString(),
            analisis: analisis
        });

        // Mantener solo los últimos 100 análisis
        if (this.historial.length > 100) {
            this.historial.shift();
        }

        localStorage.setItem('ia_historial', JSON.stringify(this.historial));
    }

    // Cargar historial desde localStorage
    cargarHistorial() {
        const historialGuardado = localStorage.getItem('ia_historial');
        if (historialGuardado) {
            this.historial = JSON.parse(historialGuardado);
        }
    }

    // Generar reporte de IA
    generarReporteIA(datosFicha) {
        const analisis = this.analizarFicha(datosFicha);
        
        return {
            resumen: this.generarResumenEjecutivo(analisis),
            detalles: analisis,
            sugerencias: this.generarPlanAccion(analisis),
            metricas: this.calcularMetricas(analisis)
        };
    }

    generarResumenEjecutivo(analisis) {
        return {
            totalEstudiantes: analisis.riesgoAcademico.length,
            nivelRiesgo: this.calcularNivelRiesgoGeneral(analisis),
            puntosFuertes: this.identificarPuntosFuertes(analisis),
            areasMejora: this.identificarAreasMejora(analisis)
        };
    }

    generarPlanAccion(analisis) {
        const plan = [];
        
        analisis.recomendaciones.forEach(rec => {
            plan.push({
                accion: rec.accion,
                prioridad: rec.prioridad,
                plazo: this.definirPlazo(rec.prioridad),
                responsables: ['Instructor', 'Coordinador académico']
            });
        });

        return plan;
    }

    // Chatbot de asistencia para instructores
    async procesarConsulta(consulta) {
        const respuestas = {
            'calificaciones': 'Puede subir calificaciones mediante la opción "Subir Archivo" o ingresarlas manualmente en cada ficha.',
            'asistencia': 'El sistema permite registrar asistencia diaria y genera reportes automáticos de inasistencia.',
            'reportes': 'Puede generar reportes personalizados en la sección "Reportes" filtrando por fecha y tipo.',
            'problemas técnicos': 'Para asistencia técnica, contacte al soporte del sistema.',
            'fechas límite': 'Configure las fechas límite en la configuración de cada ficha.'
        };

        // Análisis de similitud básico
        const consultaLower = consulta.toLowerCase();
        let mejorCoincidencia = '';
        let mejorPuntaje = 0;

        Object.keys(respuestas).forEach(palabraClave => {
            const puntaje = this.calcularSimilitud(consultaLower, palabraClave);
            if (puntaje > mejorPuntaje) {
                mejorPuntaje = puntaje;
                mejorCoincidencia = palabraClave;
            }
        });

        if (mejorPuntaje > 0.3) {
            return {
                respuesta: respuestas[mejorCoincidencia],
                confianza: mejorPuntaje,
                sugerencias: this.generarSugerencias(mejorCoincidencia)
            };
        } else {
            return {
                respuesta: 'No entendí completamente su consulta. ¿Puede reformularla o contactar a soporte?',
                confianza: 0.1,
                sugerencias: ['Contactar soporte técnico', 'Revisar manual de usuario']
            };
        }
    }

    calcularSimilitud(texto1, texto2) {
        const palabras1 = texto1.split(' ');
        const palabras2 = texto2.split(' ');
        const coincidencias = palabras1.filter(palabra => 
            palabras2.some(p2 => p2.includes(palabra) || palabra.includes(p2))
        );
        return coincidencias.length / Math.max(palabras1.length, palabras2.length);
    }

    generarSugerencias(tema) {
        const sugerencias = {
            'calificaciones': ['Subir archivo Excel', 'Ingresar calificaciones manualmente'],
            'asistencia': ['Registrar asistencia diaria', 'Generar reporte de inasistencia'],
            'reportes': ['Reporte académico', 'Reporte de asistencia', 'Reporte de progreso']
        };
        return sugerencias[tema] || ['Contactar soporte'];
    }
}

// Instancia global del asistente IA
window.asistenteIA = new AsistenteIA();