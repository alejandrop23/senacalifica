// dashboard.js - Funcionalidades del panel principal de SENA Califica

class DashboardSENA {
    constructor() {
        this.usuarioActual = null;
        this.inicializado = false;
    }

    // Método principal de inicialización
    inicializar() {
        this.verificarAutenticacion();
        this.configurarNavegacion();
        this.configurarEventos();
        this.cargarDatosIniciales();
        this.inicializado = true;
        
        console.log('Dashboard SENA Califica inicializado correctamente');
    }

    // Verificar si el usuario está autenticado
    verificarAutenticacion() {
        this.usuarioActual = JSON.parse(localStorage.getItem('usuarioActual'));
        
        if (!this.usuarioActual) {
            window.location.href = 'index.html';
            return false;
        }
        
        this.actualizarInterfazUsuario();
        return true;
    }

    // Actualizar la información del usuario en la interfaz
    actualizarInterfazUsuario() {
        if (!this.usuarioActual) return;

        const elementos = {
            'nombre-usuario': this.usuarioActual.nombre,
            'avatar-usuario': this.usuarioActual.avatar,
            'avatar-perfil': this.usuarioActual.avatar,
            'ultimo-inicio': this.usuarioActual.ultimoInicio || 'Nunca'
        };

        Object.keys(elementos).forEach(id => {
            const elemento = document.getElementById(id);
            if (elemento) {
                elemento.textContent = elementos[id];
            }
        });

        // Actualizar formulario de perfil si existe
        if (document.getElementById('nombre-completo')) {
            document.getElementById('nombre-completo').value = this.usuarioActual.nombre;
            document.getElementById('correo').value = this.usuarioActual.email;
            document.getElementById('telefono').value = this.usuarioActual.telefono || '';
        }
    }

    // Configurar la navegación entre secciones
    configurarNavegacion() {
        const enlacesMenu = document.querySelectorAll('.enlace-menu');
        const enlaceSalir = document.getElementById('enlace-salir');

        // Navegación entre páginas
        enlacesMenu.forEach(enlace => {
            enlace.addEventListener('click', (e) => {
                e.preventDefault();
                this.cambiarSeccion(enlace);
            });
        });

        // Cerrar sesión
        if (enlaceSalir) {
            enlaceSalir.addEventListener('click', (e) => {
                e.preventDefault();
                this.cerrarSesion();
            });
        }
    }

    // Cambiar entre secciones del dashboard
    cambiarSeccion(enlace) {
        // Remover clase activa de todos los enlaces
        document.querySelectorAll('.enlace-menu').forEach(e => {
            e.classList.remove('activo');
        });

        // Agregar clase activa al enlace clickeado
        enlace.classList.add('activo');

        // Ocultar todas las secciones
        document.querySelectorAll('.seccion-pagina').forEach(seccion => {
            seccion.classList.remove('activa');
        });

        // Mostrar la sección correspondiente
        const paginaId = enlace.getAttribute('data-pagina');
        const seccion = document.getElementById(paginaId);
        
        if (seccion) {
            seccion.classList.add('activa');
            
            // Cargar datos específicos de la sección
            this.cargarDatosSeccion(paginaId);
        }
    }

    // Configurar eventos de botones y formularios
    configurarEventos() {
        // Gestión de perfil
        this.configurarEventosPerfil();
        
        // Gestión de reportes
        this.configurarEventosReportes();
        
        // Gestión de modal de contraseña
        this.configurarModalContrasena();
    }

    configurarEventosPerfil() {
        const guardarPerfilBtn = document.getElementById('guardar-perfil');
        const cambiarContrasenaBtn = document.getElementById('cambiar-contrasena-btn');

        if (guardarPerfilBtn) {
            guardarPerfilBtn.addEventListener('click', () => this.guardarPerfil());
        }

        if (cambiarContrasenaBtn) {
            cambiarContrasenaBtn.addEventListener('click', () => this.mostrarModalContrasena());
        }
    }

    configurarEventosReportes() {
        const generarReporteBtn = document.getElementById('generar-reporte');
        const reiniciarFiltrosBtn = document.getElementById('reiniciar-filtros');

        if (generarReporteBtn) {
            generarReporteBtn.addEventListener('click', () => this.generarReporte());
        }

        if (reiniciarFiltrosBtn) {
            reiniciarFiltrosBtn.addEventListener('click', () => this.reiniciarFiltrosReportes());
        }
    }

    configurarModalContrasena() {
        const guardarContrasenaBtn = document.getElementById('guardar-contrasena');
        const cancelarContrasenaBtn = document.getElementById('cancelar-contrasena');
        const modal = document.getElementById('modal-cambiar-contrasena');

        if (guardarContrasenaBtn) {
            guardarContrasenaBtn.addEventListener('click', () => this.cambiarContrasena());
        }

        if (cancelarContrasenaBtn) {
            cancelarContrasenaBtn.addEventListener('click', () => this.cerrarModalContrasena());
        }

        // Cerrar modal al hacer clic fuera
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.cerrarModalContrasena();
                }
            });
        }
    }

    // Cargar datos iniciales del dashboard
    cargarDatosIniciales() {
        this.cargarEstadisticas();
        this.cargarSeccionDashboard();
    }

    // Cargar datos específicos de cada sección
    cargarDatosSeccion(seccionId) {
        switch (seccionId) {
            case 'pagina-dashboard':
                this.cargarSeccionDashboard();
                break;
            case 'pagina-vista-fichas':
                this.cargarSeccionFichas();
                break;
            case 'pagina-reportes':
                this.cargarSeccionReportes();
                break;
            case 'pagina-configuracion':
                this.cargarSeccionConfiguracion();
                break;
        }
    }

    // Cargar sección del dashboard principal
    cargarSeccionDashboard() {
        this.cargarAlertasRiesgo();
        this.cargarRecomendacionesIA();
        this.cargarFichasRecientes();
    }

    // Cargar sección de fichas
    cargarSeccionFichas() {
        this.cargarRevisionesPendientes();
    }

    // Cargar sección de reportes
    cargarSeccionReportes() {
        this.cargarReportesRecientes();
    }

    // Cargar sección de configuración
    cargarSeccionConfiguracion() {
        // Datos ya cargados en actualizarInterfazUsuario()
    }

    // Cargar estadísticas generales
    cargarEstadisticas() {
        const contenedores = [
            'contenedor-estadisticas',
            'contenedor-estadisticas-fichas'
        ];

        const estadisticas = {
            totalFichas: 42,
            fichasActivas: 38,
            estudiantesMatriculados: 1245,
            revisionesPendientes: 7
        };

        contenedores.forEach(contenedorId => {
            const contenedor = document.getElementById(contenedorId);
            if (contenedor) {
                contenedor.innerHTML = this.generarHTMLEstadisticas(estadisticas);
            }
        });
    }

    // Generar HTML para las estadísticas
    generarHTMLEstadisticas(estadisticas) {
        return `
            <div class="tarjeta-estadistica">
                <h3>Total Fichas</h3>
                <div class="numero">${estadisticas.totalFichas}</div>
            </div>
            <div class="tarjeta-estadistica">
                <h3>Fichas Activas</h3>
                <div class="numero">${estadisticas.fichasActivas}</div>
            </div>
            <div class="tarjeta-estadistica">
                <h3>Estudiantes Matriculados</h3>
                <div class="numero">${Utilidades.formatearNumero(estadisticas.estudiantesMatriculados)}</div>
            </div>
            <div class="tarjeta-estadistica">
                <h3>Revisiones Pendientes</h3>
                <div class="numero">${estadisticas.revisionesPendientes}</div>
            </div>
        `;
    }

    // Cargar alertas de riesgo académico
    cargarAlertasRiesgo() {
        const contenedor = document.getElementById('alertas-riesgo');
        if (!contenedor) return;

        const alertas = [
            {
                ficha: "Ficha 001",
                descripcion: "5 estudiantes en riesgo de reprobar debido a bajas calificaciones"
            },
            {
                ficha: "Ficha 003",
                descripcion: "3 estudiantes con registros de asistencia incompletos"
            },
            {
                ficha: "Ficha 007",
                descripcion: "1 estudiante sin calificaciones enviadas para el Q3"
            }
        ];

        contenedor.innerHTML = alertas.map(alerta => `
            <div class="alerta alerta-advertencia">
                <p><strong>${alerta.ficha}:</strong> ${alerta.descripcion}</p>
            </div>
        `).join('');
    }

    // Cargar recomendaciones de IA
    cargarRecomendacionesIA() {
        const contenedor = document.getElementById('recomendaciones-ia');
        if (!contenedor) return;

        const recomendaciones = [
            {
                tipo: "Revisar Ficha",
                descripcion: "Considera proporcionar apoyo adicional a estudiantes en riesgo de la Ficha 001"
            },
            {
                tipo: "Consistencia de Datos",
                descripcion: "Verificar datos de asistencia para Ficha 003"
            },
            {
                tipo: "Tendencia de Rendimiento",
                descripcion: "Ficha 005 muestra mejoras en las calificaciones promedio"
            }
        ];

        contenedor.innerHTML = recomendaciones.map(rec => `
            <div class="alerta alerta-info">
                <p><strong>${rec.tipo}:</strong> ${rec.descripcion}</p>
            </div>
        `).join('');
    }

    // Cargar fichas recientes
    cargarFichasRecientes() {
        const tabla = document.getElementById('tabla-fichas-recientes');
        if (!tabla) return;

        const fichas = [
            {
                id: "Ficha_001",
                programa: "Desarrollo de Software",
                instructor: "Maria Rodriguez",
                estado: "ACTIVA",
                fecha: "2023-10-26"
            },
            {
                id: "Ficha_002",
                programa: "Diseño Gráfico",
                instructor: "Juan Perez",
                estado: "ACTIVA",
                fecha: "2023-10-25"
            },
            {
                id: "Ficha_003",
                programa: "Marketing Digital",
                instructor: "Ana Gomez",
                estado: "PENDIENTE REVISIÓN",
                fecha: "2023-10-24"
            },
            {
                id: "Ficha_004",
                programa: "Administración de Redes",
                instructor: "Carlos Sanchez",
                estado: "ACTIVA",
                fecha: "2023-10-23"
            },
            {
                id: "Ficha_005",
                programa: "Desarrollo Web",
                instructor: "Laura Diaz",
                estado: "ACTIVA",
                fecha: "2023-10-22"
            }
        ];

        tabla.innerHTML = this.generarHTMLTablaFichas(fichas);
    }

    // Cargar revisiones pendientes
    cargarRevisionesPendientes() {
        const tabla = document.getElementById('tabla-revisiones-pendientes');
        if (!tabla) return;

        const revisiones = [
            {
                id: "Ficha_003",
                programa: "Marketing Digital",
                instructor: "Ana Gomez",
                razon: "Registros de asistencia incompletos",
                fecha: "2023-10-24"
            },
            {
                id: "Ficha_007",
                programa: "Diseño Gráfico",
                instructor: "Maria Rodriguez",
                razon: "No se enviaron calificaciones para Q3",
                fecha: "2023-10-20"
            },
            {
                id: "Ficha_012",
                programa: "Desarrollo de Software",
                instructor: "Juan Perez",
                razon: "Discrepancia en calificaciones finales",
                fecha: "2023-10-18"
            },
            {
                id: "Ficha_015",
                programa: "Administración de Redes",
                instructor: "Laura Diaz",
                razon: "Faltan evaluaciones de estudiantes",
                fecha: "2023-10-15"
            }
        ];

        tabla.innerHTML = this.generarHTMLTablaRevisiones(revisiones);
    }

    // Cargar reportes recientes
    cargarReportesRecientes() {
        const tabla = document.getElementById('tabla-reportes');
        if (!tabla) return;

        const reportes = [
            {
                id: "RPT-001",
                tipo: "Riesgo Académico",
                generadoPor: "Maria Rodriguez",
                fecha: "2023-10-26",
                estado: "COMPLETADO"
            },
            {
                id: "RPT-002",
                tipo: "Resumen de Asistencia",
                generadoPor: "Juan Perez",
                fecha: "2023-10-25",
                estado: "COMPLETADO"
            },
            {
                id: "RPT-003",
                tipo: "Resumen de Progreso",
                generadoPor: "Maria Rodriguez",
                fecha: "2023-10-24",
                estado: "PROCESANDO"
            },
            {
                id: "RPT-004",
                tipo: "Auditoría de Calidad",
                generadoPor: "Ana Gomez",
                fecha: "2023-10-23",
                estado: "COMPLETADO"
            },
            {
                id: "RPT-005",
                tipo: "Riesgo Académico",
                generadoPor: "Juan Perez",
                fecha: "2023-10-22",
                estado: "COMPLETADO"
            }
        ];

        tabla.innerHTML = this.generarHTMLTablaReportes(reportes);
    }

    // Generar HTML para tabla de fichas
    generarHTMLTablaFichas(fichas) {
        return `
            <thead>
                <tr>
                    <th>ID FICHA</th>
                    <th>PROGRAMA</th>
                    <th>INSTRUCTOR</th>
                    <th>ESTADO</th>
                    <th>ÚLTIMA ACTUALIZACIÓN</th>
                    <th>ACCIONES</th>
                </tr>
            </thead>
            <tbody>
                ${fichas.map(ficha => `
                    <tr>
                        <td>${ficha.id}</td>
                        <td>${ficha.programa}</td>
                        <td>${ficha.instructor}</td>
                        <td>${ficha.estado}</td>
                        <td>${ficha.fecha}</td>
                        <td>
                            <button class="btn ${ficha.estado === 'PENDIENTE REVISIÓN' ? 'btn-secundario' : 'btn-primario'}">
                                ${ficha.estado === 'PENDIENTE REVISIÓN' ? 'Revisar Datos' : 'Ver Detalles'}
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        `;
    }

    // Generar HTML para tabla de revisiones
    generarHTMLTablaRevisiones(revisiones) {
        return `
            <thead>
                <tr>
                    <th>ID FICHA</th>
                    <th>PROGRAMA</th>
                    <th>INSTRUCTOR</th>
                    <th>RAZÓN PARA REVISIÓN</th>
                    <th>ÚLTIMA ACTUALIZACIÓN</th>
                    <th>ACCIONES</th>
                </tr>
            </thead>
            <tbody>
                ${revisiones.map(rev => `
                    <tr>
                        <td>${rev.id}</td>
                        <td>${rev.programa}</td>
                        <td>${rev.instructor}</td>
                        <td>${rev.razon}</td>
                        <td>${rev.fecha}</td>
                        <td><button class="btn btn-primario">Revisar Datos</button></td>
                    </tr>
                `).join('')}
            </tbody>
        `;
    }

    // Generar HTML para tabla de reportes
    generarHTMLTablaReportes(reportes) {
        return `
            <thead>
                <tr>
                    <th>ID REPORTE</th>
                    <th>TIPO</th>
                    <th>GENERADO POR</th>
                    <th>FECHA</th>
                    <th>ESTADO</th>
                    <th>ACCIONES</th>
                </tr>
            </thead>
            <tbody>
                ${reportes.map(reporte => `
                    <tr>
                        <td>${reporte.id}</td>
                        <td>${reporte.tipo}</td>
                        <td>${reporte.generadoPor}</td>
                        <td>${reporte.fecha}</td>
                        <td>${reporte.estado}</td>
                        <td>
                            <button class="btn ${reporte.estado === 'PROCESANDO' ? 'btn-secundario' : 'btn-primario'}">
                                ${reporte.estado === 'PROCESANDO' ? 'Ver Detalles' : 'Ver / Descargar'}
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        `;
    }

    // Guardar perfil del usuario
    guardarPerfil() {
        const nombreCompleto = document.getElementById('nombre-completo').value;
        const correo = document.getElementById('correo').value;
        const telefono = document.getElementById('telefono').value;

        if (!nombreCompleto || !correo) {
            Utilidades.mostrarNotificacion('Por favor, completa al menos el nombre y el correo electrónico.', 'advertencia');
            return;
        }

        if (!Utilidades.validarEmail(correo)) {
            Utilidades.mostrarNotificacion('Por favor, ingresa un correo electrónico válido.', 'advertencia');
            return;
        }

        // Actualizar información del usuario
        this.usuarioActual.nombre = nombreCompleto;
        this.usuarioActual.email = correo;
        this.usuarioActual.telefono = telefono;
        this.usuarioActual.avatar = nombreCompleto.split(' ').map(n => n[0]).join('').toUpperCase();

        localStorage.setItem('usuarioActual', JSON.stringify(this.usuarioActual));
        this.actualizarInterfazUsuario();

        Utilidades.mostrarNotificacion('Perfil actualizado exitosamente.', 'exito');
    }

    // Mostrar modal para cambiar contraseña
    mostrarModalContrasena() {
        const modal = document.getElementById('modal-cambiar-contrasena');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    // Cerrar modal de contraseña
    cerrarModalContrasena() {
        const modal = document.getElementById('modal-cambiar-contrasena');
        if (modal) {
            modal.style.display = 'none';
            // Limpiar campos
            document.getElementById('contrasena-actual').value = '';
            document.getElementById('nueva-contrasena').value = '';
            document.getElementById('confirmar-contrasena').value = '';
        }
    }

    // Cambiar contraseña del usuario
    cambiarContrasena() {
        const contrasenaActual = document.getElementById('contrasena-actual').value;
        const nuevaContrasena = document.getElementById('nueva-contrasena').value;
        const confirmarContrasena = document.getElementById('confirmar-contrasena').value;

        if (!contrasenaActual || !nuevaContrasena || !confirmarContrasena) {
            Utilidades.mostrarNotificacion('Por favor, completa todos los campos.', 'advertencia');
            return;
        }

        if (nuevaContrasena.length < 6) {
            Utilidades.mostrarNotificacion('La nueva contraseña debe tener al menos 6 caracteres.', 'advertencia');
            return;
        }

        if (nuevaContrasena !== confirmarContrasena) {
            Utilidades.mostrarNotificacion('Las contraseñas nuevas no coinciden.', 'advertencia');
            return;
        }

        // Simular cambio de contraseña exitoso
        Utilidades.mostrarNotificacion('Contraseña cambiada exitosamente.', 'exito');
        this.cerrarModalContrasena();
    }

    // Generar reporte
    generarReporte() {
        const tipoReporte = document.getElementById('tipo-reporte').value;
        const fechaFin = document.getElementById('fecha-fin').value;

        if (!tipoReporte) {
            Utilidades.mostrarNotificacion('Por favor, selecciona un tipo de reporte.', 'advertencia');
            return;
        }

        Utilidades.mostrarNotificacion(`Generando reporte de tipo: ${tipoReporte}...`, 'info');

        // Simular generación de reporte
        setTimeout(() => {
            Utilidades.mostrarNotificacion('Reporte generado exitosamente. Puedes verlo en la lista de reportes recientes.', 'exito');
            this.cargarReportesRecientes(); // Recargar la tabla
        }, 2000);
    }

    // Reiniciar filtros de reportes
    reiniciarFiltrosReportes() {
        document.getElementById('tipo-reporte').value = '';
        document.getElementById('fecha-fin').value = '';
    }

    // Cerrar sesión del usuario
    cerrarSesion() {
        localStorage.removeItem('usuarioActual');
        window.location.href = 'index.html';
    }

    // Método para obtener estadísticas (podría conectarse a una API real)
    async obtenerEstadisticas() {
        try {
            // Simular llamada a API
            await new Promise(resolve => setTimeout(resolve, 500));
            
            return {
                totalFichas: 42,
                fichasActivas: 38,
                estudiantesMatriculados: 1245,
                revisionesPendientes: 7
            };
        } catch (error) {
            console.error('Error obteniendo estadísticas:', error);
            return null;
        }
    }
}

// Inicializar el dashboard cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    const dashboard = new DashboardSENA();
    dashboard.inicializar();
    
    // Hacer disponible globalmente para debugging
    window.dashboard = dashboard;
});