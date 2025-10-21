// Manejo de autenticación y registro
document.addEventListener('DOMContentLoaded', function() {
    const formularioLogin = document.getElementById('formulario-login');
    const formularioRegistro = document.getElementById('formulario-registro');
    
    if (formularioLogin) {
        formularioLogin.addEventListener('submit', function(e) {
            e.preventDefault();
            iniciarSesion();
        });
    }
    
    if (formularioRegistro) {
        formularioRegistro.addEventListener('submit', function(e) {
            e.preventDefault();
            registrarUsuario();
        });
    }
});

function iniciarSesion() {
    const email = document.querySelector('#formulario-login input[type="email"]').value;
    const contrasena = document.querySelector('#formulario-login input[type="password"]').value;
    
    // Simular autenticación
    if (email && contrasena) {
        const usuario = {
            nombre: "Maria Rodriguez",
            email: email,
            avatar: "MR",
            tipo: "instructor",
            ultimoInicio: new Date().toLocaleString('es-ES')
        };
        
        localStorage.setItem('usuarioActual', JSON.stringify(usuario));
        window.location.href = 'dashboard.html';
    } else {
        alert('Por favor, completa todos los campos.');
    }
}

function registrarUsuario() {
    const nombreCompleto = document.querySelector('#formulario-registro input[type="text"]').value;
    const email = document.querySelectorAll('#formulario-registro input[type="email"]')[0].value;
    const contrasena = document.querySelectorAll('#formulario-registro input[type="password"]')[0].value;
    const confirmarContrasena = document.querySelectorAll('#formulario-registro input[type="password"]')[1].value;
    const tipoCuenta = document.querySelector('input[name="tipo-cuenta"]:checked').value;
    
    if (!nombreCompleto || !email || !contrasena || !confirmarContrasena) {
        alert('Por favor, completa todos los campos.');
        return;
    }
    
    if (contrasena !== confirmarContrasena) {
        alert('Las contraseñas no coinciden.');
        return;
    }
    
    const usuario = {
        nombre: nombreCompleto,
        email: email,
        avatar: nombreCompleto.split(' ').map(n => n[0]).join('').toUpperCase(),
        tipo: tipoCuenta,
        ultimoInicio: new Date().toLocaleString('es-ES')
    };
    
    localStorage.setItem('usuarioActual', JSON.stringify(usuario));
    window.location.href = 'dashboard.html';
}