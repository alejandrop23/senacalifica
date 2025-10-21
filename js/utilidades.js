// Utilidades generales para la aplicación
const Utilidades = {
    // Formatear fecha
    formatearFecha: function(fecha) {
        return new Date(fecha).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    },
    
    // Formatear número con separadores de miles
    formatearNumero: function(numero) {
        return numero.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    
    // Validar email
    validarEmail: function(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },
    
    // Mostrar notificación
    mostrarNotificacion: function(mensaje, tipo = 'info') {
        // Crear elemento de notificación
        const notificacion = document.createElement('div');
        notificacion.className = `notificacion notificacion-${tipo}`;
        notificacion.innerHTML = `
            <span>${mensaje}</span>
            <button class="cerrar-notificacion">×</button>
        `;
        
        // Estilos para la notificación
        notificacion.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 5px;
            color: white;
            z-index: 10000;
            max-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            justify-content: space-between;
            align-items: center;
            animation: slideIn 0.3s ease-out;
        `;
        
        // Colores según el tipo
        const colores = {
            info: '#3498db',
            exito: '#27ae60',
            advertencia: '#f39c12',
            error: '#e74c3c'
        };
        
        notificacion.style.backgroundColor = colores[tipo] || colores.info;
        
        // Botón cerrar
        const botonCerrar = notificacion.querySelector('.cerrar-notificacion');
        botonCerrar.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            margin-left: 10px;
        `;
        
        botonCerrar.addEventListener('click', function() {
            notificacion.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notificacion.parentNode) {
                    notificacion.parentNode.removeChild(notificacion);
                }
            }, 300);
        });
        
        // Auto-eliminar después de 5 segundos
        setTimeout(() => {
            if (notificacion.parentNode) {
                notificacion.style.animation = 'slideOut 0.3s ease-in';
                setTimeout(() => {
                    if (notificacion.parentNode) {
                        notificacion.parentNode.removeChild(notificacion);
                    }
                }, 300);
            }
        }, 5000);
        
        document.body.appendChild(notificacion);
        
        // Agregar estilos de animación si no existen
        if (!document.querySelector('#estilos-notificacion')) {
            const estilos = document.createElement('style');
            estilos.id = 'estilos-notificacion';
            estilos.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(estilos);
        }
    },
    
    // Cargar datos desde API simulada
    cargarDatos: async function(endpoint) {
        try {
            // Simular llamada a API
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Datos de ejemplo según el endpoint
            const datos = {
                'estadisticas': {
                    totalFichas: 42,
                    fichasActivas: 38,
                    estudiantesMatriculados: 1245,
                    revisionesPendientes: 7
                },
                'fichas': [
                    // ... datos de fichas
                ]
            };
            
            return datos[endpoint] || null;
        } catch (error) {
            console.error('Error cargando datos:', error);
            this.mostrarNotificacion('Error al cargar los datos', 'error');
            return null;
        }
    }
};

// Hacer utilidades disponibles globalmente
window.Utilidades = Utilidades;