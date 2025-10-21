// ia-interfaz.js - Interfaz para interactuar con la IA
class InterfazIA {
    constructor() {
        this.chatbotVisible = false;
        this.inicializarChatbot();
    }

    inicializarChatbot() {
        const botonChatbot = document.getElementById('boton-chatbot');
        const modalChatbot = document.getElementById('modal-chatbot-ia');
        const cerrarChatbot = document.getElementById('cerrar-chatbot');
        const enviarChat = document.getElementById('enviar-chat');
        const inputChat = document.getElementById('input-chat');

        botonChatbot.addEventListener('click', () => this.toggleChatbot());
        cerrarChatbot.addEventListener('click', () => this.ocultarChatbot());
        
        enviarChat.addEventListener('click', () => this.enviarMensaje());
        inputChat.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.enviarMensaje();
        });
    }

    toggleChatbot() {
        const modal = document.getElementById('modal-chatbot-ia');
        if (this.chatbotVisible) {
            this.ocultarChatbot();
        } else {
            this.mostrarChatbot();
        }
    }

    mostrarChatbot() {
        const modal = document.getElementById('modal-chatbot-ia');
        modal.style.display = 'block';
        this.chatbotVisible = true;
    }

    ocultarChatbot() {
        const modal = document.getElementById('modal-chatbot-ia');
        modal.style.display = 'none';
        this.chatbotVisible = false;
    }

    async enviarMensaje() {
        const input = document.getElementById('input-chat');
        const mensaje = input.value.trim();
        
        if (!mensaje) return;

        this.agregarMensaje('usuario', mensaje);
        input.value = '';

        // Mostrar typing indicator
        this.mostrarTyping();

        try {
            const respuesta = await asistenteIA.procesarConsulta(mensaje);
            
            // Ocultar typing indicator
            this.ocultarTyping();
            
            this.agregarMensaje('ia', respuesta.respuesta, respuesta.sugerencias);
        } catch (error) {
            this.ocultarTyping();
            this.agregarMensaje('ia', 'Lo siento, hubo un error procesando tu consulta.');
        }
    }

    agregarMensaje(remitente, mensaje, sugerencias = []) {
        const contenedor = document.getElementById('chat-mensajes');
        const mensajeDiv = document.createElement('div');
        
        mensajeDiv.className = `mensaje-${remitente}`;
        mensajeDiv.style.marginBottom = '10px';
        mensajeDiv.style.padding = '10px';
        mensajeDiv.style.borderRadius = '10px';
        mensajeDiv.style.background = remitente === 'usuario' ? '#e3f2fd' : '#f5f5f5';
        
        mensajeDiv.innerHTML = `
            <strong>${remitente === 'usuario' ? 'Tú' : 'Asistente IA'}:</strong> ${mensaje}
            ${sugerencias.length > 0 ? `
                <div style="margin-top: 5px; font-size: 12px;">
                    <strong>Sugerencias:</strong> ${sugerencias.join(', ')}
                </div>
            ` : ''}
        `;

        contenedor.appendChild(mensajeDiv);
        contenedor.scrollTop = contenedor.scrollHeight;
    }

    mostrarTyping() {
        const contenedor = document.getElementById('chat-mensajes');
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = '<strong>Asistente IA:</strong> <em>Escribiendo...</em>';
        typingDiv.style.fontStyle = 'italic';
        typingDiv.style.color = '#666';
        
        contenedor.appendChild(typingDiv);
        contenedor.scrollTop = contenedor.scrollHeight;
    }

    ocultarTyping() {
        const typingDiv = document.getElementById('typing-indicator');
        if (typingDiv) {
            typingDiv.remove();
        }
    }

    // Mostrar análisis de IA en el dashboard
    mostrarAnalisisIA(analisis) {
        const contenedor = document.getElementById('recomendaciones-ia');
        if (!contenedor) return;

        const html = `
            <div class="alerta alerta-info">
                <h4>Análisis de IA - Resumen</h4>
                <p><strong>Estudiantes en riesgo:</strong> ${analisis.riesgoAcademico.length}</p>
                <p><strong>Nivel de alerta:</strong> ${analisis.alertas.length > 0 ? 'ALTO' : 'BAJO'}</p>
                <p><strong>Recomendaciones:</strong> ${analisis.recomendaciones.length}</p>
            </div>
            ${analisis.recomendaciones.map(rec => `
                <div class="alerta alerta-${rec.prioridad === 'ALTA' ? 'advertencia' : 'info'}">
                    <strong>${rec.tipo.replace('_', ' ')}:</strong> ${rec.mensaje}
                </div>
            `).join('')}
        `;

        contenedor.innerHTML = html;
    }
}

// Inicializar la interfaz IA cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    window.interfazIA = new InterfazIA();
    
    // Cargar historial de IA si existe
    if (window.asistenteIA) {
        window.asistenteIA.cargarHistorial();
    }
});