// subida-archivos.js - Manejo de subida de archivos con integración IA
class ManejadorSubidaArchivos {
    constructor() {
        this.archivoActual = null;
        this.procesando = false;
    }

    // Configurar todos los eventos de subida
    configurar() {
        this.configurarBotonExaminar();
        this.configurarArrastrarSoltar();
        this.configurarEventosArchivo();
    }

    configurarBotonExaminar() {
        const botonExaminar = document.getElementById('examinar-archivos');
        const entradaArchivo = document.getElementById('entrada-archivo');
        
        if (botonExaminar && entradaArchivo) {
            botonExaminar.addEventListener('click', () => {
                entradaArchivo.click();
            });
        }
    }

    configurarArrastrarSoltar() {
        const zonaArrastrar = document.getElementById('zona-arrastrar');
        
        if (zonaArrastrar) {
            // Prevenir comportamiento por defecto
            ['dragover', 'dragenter', 'dragleave', 'drop'].forEach(evento => {
                zonaArrastrar.addEventListener(evento, (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                });
            });

            // Efecto visual al arrastrar
            zonaArrastrar.addEventListener('dragover', () => {
                zonaArrastrar.style.backgroundColor = '#f0f8ff';
                zonaArrastrar.style.borderColor = '#3498db';
            });

            zonaArrastrar.addEventListener('dragleave', () => {
                zonaArrastrar.style.backgroundColor = '';
                zonaArrastrar.style.borderColor = '#3498db';
            });

            // Manejar archivo soltado
            zonaArrastrar.addEventListener('drop', (e) => {
                zonaArrastrar.style.backgroundColor = '';
                zonaArrastrar.style.borderColor = '#3498db';
                
                if (e.dataTransfer.files.length > 0) {
                    this.manejarArchivoSeleccionado(e.dataTransfer.files[0]);
                }
            });
        }
    }

    configurarEventosArchivo() {
        const entradaArchivo = document.getElementById('entrada-archivo');
        
        if (entradaArchivo) {
            entradaArchivo.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    this.manejarArchivoSeleccionado(e.target.files[0]);
                }
            });
        }
    }

    // Manejar archivo seleccionado por el usuario
    async manejarArchivoSeleccionado(archivo) {
        if (this.procesando) {
            this.mostrarMensaje('Ya se está procesando un archivo. Espere por favor.', 'advertencia');
            return;
        }

        // Validar archivo
        const validacion = this.validarArchivo(archivo);
        if (!validacion.valido) {
            this.mostrarMensaje(validacion.mensaje, 'error');
            return;
        }

        this.archivoActual = archivo;
        this.procesando = true;

        // Actualizar interfaz
        this.actualizarEstadoSubida(`Procesando archivo: ${archivo.name}...`);
        this.mostrarIndicatorProcesamiento(true);

        try {
            // Procesar con IA
            const resultado = await this.procesarConIA(archivo);
            this.mostrarResultadosIA(resultado);
            
        } catch (error) {
            this.mostrarMensaje(`Error al procesar el archivo: ${error.message}`, 'error');
        } finally {
            this.procesando = false;
            this.mostrarIndicatorProcesamiento(false);
        }
    }

    // Validar archivo antes de procesar
    validarArchivo(archivo) {
        // Verificar tipo de archivo
        const extensionesPermitidas = ['.xlsx', '.xls'];
        const extension = archivo.name.toLowerCase().substring(archivo.name.lastIndexOf('.'));
        
        if (!extensionesPermitidas.includes(extension)) {
            return {
                valido: false,
                mensaje: 'Tipo de archivo no permitido. Solo se aceptan archivos Excel (.xlsx, .xls).'
            };
        }

        // Verificar tamaño (10MB máximo)
        const tamanoMaximo = 10 * 1024 * 1024; // 10MB en bytes
        if (archivo.size > tamanoMaximo) {
            return {
                valido: false,
                mensaje: 'El archivo es demasiado grande. El tamaño máximo permitido es 10MB.'
            };
        }

        // Verificar archivo vacío
        if (archivo.size === 0) {
            return {
                valido: false,
                mensaje: 'El archivo está vacío.'
            };
        }

        return { valido: true, mensaje: 'Archivo válido' };
    }

    // Procesar archivo usando la IA
    async procesarConIA(archivo) {
        this.actualizarEstadoSubida('Analizando estructura del archivo...');

        // Simular lectura del archivo (en un caso real, aquí se usaría una librería como SheetJS)
        const datosArchivo = await this.simularLecturaArchivo(archivo);
        
        this.actualizarEstadoSubida('Evaluando calidad de datos con IA...');
        
        // Procesar con el módulo de IA
        const analisisCalidad = await procesadorIA.evaluarCalidadDatos(datosArchivo);
        
        this.actualizarEstadoSubida('Generando recomendaciones inteligentes...');
        
        // Analizar con el asistente IA
        const analisisFicha = await asistenteIA.analizarFicha(datosArchivo);
        
        this.actualizarEstadoSubida('Generando reporte final...');

        return {
            archivo: archivo.name,
            datos: datosArchivo,
            calidad: analisisCalidad,
            analisis: analisisFicha,
            timestamp: new Date().toISOString()
        };
    }

    // Simular lectura de archivo Excel (esto sería reemplazado por SheetJS en producción)
    async simularLecturaArchivo(archivo) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Generar datos de ejemplo basados en el archivo
                const datosEjemplo = this.generarDatosEjemplo(archivo.name);
                resolve(datosEjemplo);
            }, 2000);
        });
    }

    // Generar datos de ejemplo para demostración
    generarDatosEjemplo(nombreArchivo) {
        const estudiantes = [];
        const totalEstudiantes = Math.floor(Math.random() * 20) + 30; // 30-50 estudiantes

        for (let i = 1; i <= totalEstudiantes; i++) {
            const promedio = parseFloat((Math.random() * 2 + 2.5).toFixed(2)); // 2.5-4.5
            const asistencia = Math.floor(Math.random() * 30) + 70; // 70-100%
            
            estudiantes.push({
                id: i,
                nombre: `Estudiante ${i}`,
                documento: `DOC${100000 + i}`,
                calificaciones: {
                    parcial1: parseFloat((Math.random() * 5).toFixed(2)),
                    parcial2: parseFloat((Math.random() * 5).toFixed(2)),
                    final: parseFloat((Math.random() * 5).toFixed(2))
                },
                asistencias: {
                    presentes: Math.floor(Math.random() * 40) + 5,
                    total: 45
                },
                promedio: promedio,
                porcentajeAsistencia: asistencia,
                estado: promedio >= 3.0 && asistencia >= 75 ? 'APROBADO' : 'EN_RIESGO'
            });
        }

        return {
            metadata: {
                nombreArchivo: nombreArchivo,
                fechaProcesamiento: new Date().toISOString(),
                totalEstudiantes: totalEstudiantes,
                programa: this.extraerProgramaDeNombre(nombreArchivo)
            },
            estudiantes: estudiantes,
            estadisticas: this.calcularEstadisticasGenerales(estudiantes)
        };
    }

    extraerProgramaDeNombre(nombreArchivo) {
        const programas = [
            'Desarrollo de Software', 
            'Diseño Gráfico', 
            'Marketing Digital', 
            'Administración de Redes',
            'Desarrollo Web'
        ];
        return programas[Math.floor(Math.random() * programas.length)];
    }

    calcularEstadisticasGenerales(estudiantes) {
        const promedios = estudiantes.map(e => e.promedio);
        const asistencias = estudiantes.map(e => e.porcentajeAsistencia);
        
        const promedioGeneral = promedios.reduce((a, b) => a + b, 0) / promedios.length;
        const asistenciaPromedio = asistencias.reduce((a, b) => a + b, 0) / asistencias.length;
        const estudiantesRiesgo = estudiantes.filter(e => e.estado === 'EN_RIESGO').length;

        return {
            promedioGeneral: parseFloat(promedioGeneral.toFixed(2)),
            asistenciaPromedio: parseFloat(asistenciaPromedio.toFixed(2)),
            tasaAprobacion: parseFloat(((estudiantes.length - estudiantesRiesgo) / estudiantes.length * 100).toFixed(2)),
            estudiantesRiesgo: estudiantesRiesgo,
            totalEstudiantes: estudiantes.length
        };
    }

    // Mostrar resultados del análisis de IA
    mostrarResultadosIA(resultado) {
        this.actualizarEstadoSubida(`Archivo "${resultado.archivo}" procesado exitosamente.`);
        
        // Mostrar análisis de calidad
        this.mostrarAnalisisCalidad(resultado.calidad);
        
        // Mostrar recomendaciones de IA
        this.mostrarRecomendacionesIA(resultado.analisis);
        
        // Mostrar estadísticas
        this.mostrarEstadisticas(resultado.datos.estadisticas);
        
        // Mostrar alertas importantes
        this.mostrarAlertasImportantes(resultado.analisis);
        
        // Guardar en historial
        this.guardarEnHistorial(resultado);
    }

    mostrarAnalisisCalidad(calidad) {
        const contenedor = document.getElementById('ai-insights');
        if (!contenedor) return;

        const nivelColor = calidad.nivel === 'EXCELENTE' ? 'alerta-exito' : 
                          calidad.nivel === 'BUENO' ? 'alerta-info' : 'alerta-advertencia';

        contenedor.innerHTML = `
            <div class="alerta ${nivelColor}">
                <h4>📊 Análisis de Calidad de Datos</h4>
                <p><strong>Puntaje:</strong> ${calidad.puntaje}/1.0</p>
                <p><strong>Nivel:</strong> ${calidad.nivel}</p>
                <p><strong>Completitud:</strong> ${Math.round(calidad.metricas.completitud * 100)}%</p>
                <p><strong>Consistencia:</strong> ${Math.round(calidad.metricas.consistencia * 100)}%</p>
            </div>
        `;
    }

    mostrarRecomendacionesIA(analisis) {
        const contenedor = document.getElementById('ai-insights');
        if (!contenedor) return;

        const recomendacionesHTML = analisis.recomendaciones.map(rec => `
            <div class="alerta alerta-${rec.prioridad === 'ALTA' ? 'advertencia' : 'info'}">
                <h4>💡 ${rec.tipo.replace('_', ' ')}</h4>
                <p><strong>Prioridad:</strong> ${rec.prioridad}</p>
                <p>${rec.mensaje}</p>
                <p><strong>Acción recomendada:</strong> ${rec.accion}</p>
            </div>
        `).join('');

        contenedor.innerHTML += recomendacionesHTML;
    }

    mostrarEstadisticas(estadisticas) {
        const contenedor = document.getElementById('ai-insights');
        if (!contenedor) return;

        contenedor.innerHTML += `
            <div class="alerta alerta-info">
                <h4>📈 Estadísticas Generales</h4>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <div>
                        <p><strong>Promedio General:</strong> ${estadisticas.promedioGeneral}/5.0</p>
                        <p><strong>Asistencia Promedio:</strong> ${estadisticas.asistenciaPromedio}%</p>
                    </div>
                    <div>
                        <p><strong>Tasa de Aprobación:</strong> ${estadisticas.tasaAprobacion}%</p>
                        <p><strong>Estudiantes en Riesgo:</strong> ${estadisticas.estudiantesRiesgo}</p>
                    </div>
                </div>
            </div>
        `;
    }

    mostrarAlertasImportantes(analisis) {
        const contenedor = document.getElementById('ai-insights');
        if (!contenedor) return;

        if (analisis.alertas.length > 0) {
            const alertasHTML = analisis.alertas.map(alerta => `
                <div class="alerta alerta-${alerta.severidad === 'ALTA' ? 'advertencia' : 'info'}">
                    <h4>⚠️ ${alerta.tipo.replace('_', ' ')}</h4>
                    <p>${alerta.mensaje}</p>
                    ${alerta.accion ? `<p><strong>Acción:</strong> ${alerta.accion}</p>` : ''}
                </div>
            `).join('');

            contenedor.innerHTML += alertasHTML;
        }

        if (analisis.riesgoAcademico.length > 0) {
            contenedor.innerHTML += `
                <div class="alerta alerta-advertencia">
                    <h4>🎓 Estudiantes en Riesgo Académico</h4>
                    <p>Se detectaron <strong>${analisis.riesgoAcademico.length} estudiantes</strong> que requieren atención inmediata.</p>
                    <p><strong>Recomendación:</strong> Revisar el plan de apoyo académico.</p>
                </div>
            `;
        }
    }

    // Utilidades de interfaz
    actualizarEstadoSubida(mensaje) {
        const elemento = document.getElementById('upload-status');
        if (elemento) {
            elemento.textContent = mensaje;
        }
    }

    mostrarIndicatorProcesamiento(mostrar) {
        const zonaArrastrar = document.getElementById('zona-arrastrar');
        if (zonaArrastrar) {
            if (mostrar) {
                zonaArrastrar.innerHTML = '<p>🔄 Procesando archivo con IA...</p>';
                zonaArrastrar.style.opacity = '0.7';
            } else {
                zonaArrastrar.innerHTML = `
                    <p>Arrastra y suelta tu archivo Excel aquí, o</p>
                    <button class="btn btn-primario" id="examinar-archivos">Examinar Archivos</button>
                `;
                zonaArrastrar.style.opacity = '1';
                // Reconfigurar eventos después de cambiar el HTML
                this.configurarBotonExaminar();
            }
        }
    }

    mostrarMensaje(mensaje, tipo) {
        // Usar la utilidad de notificaciones si está disponible
        if (window.Utilidades && window.Utilidades.mostrarNotificacion) {
            window.Utilidades.mostrarNotificacion(mensaje, tipo);
        } else {
            alert(mensaje);
        }
    }

    guardarEnHistorial(resultado) {
        try {
            const historial = JSON.parse(localStorage.getItem('historialProcesamientos') || '[]');
            
            historial.unshift({
                archivo: resultado.archivo,
                fecha: resultado.timestamp,
                estadisticas: resultado.datos.estadisticas,
                calidad: resultado.calidad.puntaje
            });

            // Mantener solo los últimos 10 procesamientos
            if (historial.length > 10) {
                historial.pop();
            }

            localStorage.setItem('historialProcesamientos', JSON.stringify(historial));
        } catch (error) {
            console.error('Error guardando en historial:', error);
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    const manejadorSubida = new ManejadorSubidaArchivos();
    manejadorSubida.configurar();
    
    // Hacer disponible globalmente para debugging
    window.manejadorSubida = manejadorSubida;
});