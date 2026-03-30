document.addEventListener('DOMContentLoaded', function() {
    
    const formulario = document.getElementById('formularioLogin');
    const campoEmail = document.getElementById('email');
    const campoContrasena = document.getElementById('contrasena');
    const errorEmail = document.getElementById('errorEmail');
    const errorContrasena = document.getElementById('errorContrasena');
    const botonEnviar = document.getElementById('botonEnviar');
    const mensajeGlobal = document.getElementById('mensajeGlobal');
    const checkboxRecordar = document.getElementById('recordarSesion');
    const botonMostrarContrasena = document.getElementById('botonMostrarContrasena');
    
    // Redirigir si ya hay sesión (usando utils.js)
    if (typeof redirigirSiAutenticado === 'function') {
        redirigirSiAutenticado('dashboard.html');
    }
    
    function validarFormulario() {
        const datos = {
            email: campoEmail.value.trim(),
            contrasena: campoContrasena.value
        };
        
        // Asumiendo que window.validarFormulario viene de validaciones.js
        const resultado = window.validarFormulario(datos, 'login');
        
        if (!resultado.valido) {
            mostrarErroresFormulario(resultado.errores, 'error');
            
            if (resultado.errores.email) campoEmail.classList.add('campoInvalido');
            else {
                campoEmail.classList.remove('campoInvalido');
                campoEmail.classList.add('campoValido');
            }
            
            if (resultado.errores.contrasena) campoContrasena.classList.add('campoInvalido');
            else {
                campoContrasena.classList.remove('campoInvalido');
                campoContrasena.classList.add('campoValido');
            }
            return false;
        }
        
        limpiarErroresFormulario('formularioLogin');
        campoEmail.classList.remove('campoInvalido');
        campoEmail.classList.add('campoValido');
        campoContrasena.classList.remove('campoInvalido');
        campoContrasena.classList.add('campoValido');
        
        return true;
    }
    
    function mostrarMensaje(mensaje, esError = true) {
        mensajeGlobal.textContent = mensaje;
        mensajeGlobal.classList.remove('mensajeExito', 'mensajeError');
        
        if (esError) {
            mensajeGlobal.classList.add('mensajeError');
        } else {
            mensajeGlobal.classList.add('mensajeExito');
        }
        
        mensajeGlobal.style.display = 'block';
        
        if (!esError) {
            setTimeout(() => {
                mensajeGlobal.style.display = 'none';
            }, 3000);
        }
    }
    
    function setCargando(estaCargando) {
        if (estaCargando) {
            botonEnviar.disabled = true;
            botonEnviar.textContent = 'Verificando...';
        } else {
            botonEnviar.disabled = false;
            botonEnviar.textContent = 'Iniciar sesión';
        }
    }
    
    async function manejarEnvio(evento) {
        evento.preventDefault();
        
        if (!validarFormulario()) {
            return;
        }
        
        setCargando(true);
        mensajeGlobal.style.display = 'none';
        
        const email = campoEmail.value.trim();
        const contrasena = campoContrasena.value;
        const recordarSesion = checkboxRecordar.checked;
        
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const resultado = iniciarSesion(email, contrasena, recordarSesion);
        
        if (resultado.exito) {
            mostrarMensaje(resultado.mensaje, false);
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            mostrarMensaje(resultado.mensaje, true);
            setCargando(false);
        }
    }
    
    function toggleMostrarContrasena() {
        const tipoActual = campoContrasena.type;
        
        if (tipoActual === 'password') {
            campoContrasena.type = 'text';
            botonMostrarContrasena.textContent = '🙈';
            botonMostrarContrasena.setAttribute('aria-label', 'Ocultar contraseña');
        } else {
            campoContrasena.type = 'password';
            botonMostrarContrasena.textContent = '👁️';
            botonMostrarContrasena.setAttribute('aria-label', 'Mostrar contraseña');
        }
    }
    
    function limpiarEstilosAlEscribir(evento) {
        const campo = evento.target;
        const errorDiv = campo.id === 'email' ? errorEmail : errorContrasena;
        
        campo.classList.remove('campoInvalido', 'campoValido');
        errorDiv.textContent = '';
        errorDiv.style.display = 'none';
    }
    
    formulario.addEventListener('submit', manejarEnvio);
    campoEmail.addEventListener('input', limpiarEstilosAlEscribir);
    campoContrasena.addEventListener('input', limpiarEstilosAlEscribir);
    botonMostrarContrasena.addEventListener('click', toggleMostrarContrasena);
});