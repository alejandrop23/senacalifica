// Datos de ejemplo para la aplicación
const DatosEjemplo = {
    usuarios: [
        {
            id: 1,
            nombre: "Maria Rodriguez",
            email: "maria.rodriguez@sena.edu.co",
            tipo: "instructor",
            departamento: "Tecnología e Innovación",
            idEmpleado: "SENA-1001"
        },
        {
            id: 2,
            nombre: "Juan Perez",
            email: "juan.perez@sena.edu.co",
            tipo: "instructor",
            departamento: "Diseño y Multimedia",
            idEmpleado: "SENA-1002"
        }
    ],
    
    fichas: [
        {
            id: "Ficha_001",
            programa: "Desarrollo de Software",
            instructor: "Maria Rodriguez",
            estado: "ACTIVA",
            ultimaActualizacion: "2023-10-26",
            estudiantes: 45,
            riesgoAcademico: 5
        },
        {
            id: "Ficha_002",
            programa: "Diseño Gráfico",
            instructor: "Juan Perez",
            estado: "ACTIVA",
            ultimaActualizacion: "2023-10-25",
            estudiantes: 38,
            riesgoAcademico: 2
        },
        {
            id: "Ficha_003",
            programa: "Marketing Digital",
            instructor: "Ana Gomez",
            estado: "PENDIENTE_REVISION",
            ultimaActualizacion: "2023-10-24",
            estudiantes: 42,
            riesgoAcademico: 3,
            razonRevision: "Registros de asistencia incompletos"
        },
        
    ],
    
    reportes: [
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
        }
    ],
    
    alertasRiesgo: [
        {
            fichaId: "Ficha_001",
            descripcion: "5 estudiantes en riesgo de reprobar debido a bajas calificaciones",
            prioridad: "ALTA"
        },
        {
            fichaId: "Ficha_003",
            descripcion: "3 estudiantes con registros de asistencia incompletos",
            prioridad: "MEDIA"
        }
    ],
    
    recomendacionesIA: [
        {
            tipo: "Apoyo Académico",
            descripcion: "Considera proporcionar apoyo adicional a estudiantes en riesgo de la Ficha 001",
            fichaId: "Ficha_001"
        },
        {
            tipo: "Consistencia de Datos",
            descripcion: "Verificar datos de asistencia para Ficha 003",
            fichaId: "Ficha_003"
        }
    ]
};

// Hacer datos disponibles globalmente
window.DatosEjemplo = DatosEjemplo;