document.addEventListener('DOMContentLoaded', function() {
    
    // Elementos del DOM en camelCase
    const formularioRegistro = document.getElementById('formularioRegistro');
    
    const campoNombre = document.getElementById('nombre');
    const campoEmail = document.getElementById('email');
    const campoContrasena = document.getElementById('contrasena');
    const campoConfirmarContrasena = document.getElementById('confirmarContrasena');
    
    // Obtenemos los div de error para manejo de estilos si hiciera falta (aunque validaciones.js lo puede hacer)
    const errorNombre = document.getElementById('errorNombre');
    const errorEmail = document.getElementById('errorEmail');
    const errorContrasena = document.getElementById('errorContrasena');
    const errorConfirmarContrasena = document.getElementById('errorConfirmarContrasena');
    
    const botonRegistrar = document.getElementById('botonRegistrar');
    const mensajeGlobal = document.getElementById('mensajeGlobal');
    
    const botonMostrarContrasena = document.getElementById('botonMostrarContrasena');
    const botonMostrarConfirmacion = document.getElementById('botonMostrarConfirmacion');
    
    // Redirigir si ya hay sesion
    // Redirigir si ya hay sesión
    if (typeof redirigirSiAutenticado === 'function') {
        redirigirSiAutenticado('dashboard.html');
    }
    
    // Validar formulario usando validaciones.js
    function validarFormularioRegistro() {
        const datos = {
            nombre: campoNombre.value.trim(),
            email: campoEmail.value.trim(),
            contrasena: campoContrasena.value,
            confirmarContrasena: campoConfirmarContrasena.value
        };
        
        const resultado = window.validarFormulario(datos, 'registro');
        
        if (!resultado.valido) {
            mostrarErroresFormulario(resultado.errores, 'error');
            
            if (resultado.errores.nombre) campoNombre.classList.add('campoInvalido');
            else { campoNombre.classList.remove('campoInvalido'); campoNombre.classList.add('campoValido'); }
            
            if (resultado.errores.email) campoEmail.classList.add('campoInvalido');
            else { campoEmail.classList.remove('campoInvalido'); campoEmail.classList.add('campoValido'); }
            
            if (resultado.errores.contrasena) campoContrasena.classList.add('campoInvalido');
            else { campoContrasena.classList.remove('campoInvalido'); campoContrasena.classList.add('campoValido'); }
            
            if (resultado.errores.confirmarContrasena) campoConfirmarContrasena.classList.add('campoInvalido');
            else { campoConfirmarContrasena.classList.remove('campoInvalido'); campoConfirmarContrasena.classList.add('campoValido'); }
            
            return false;
        }
        
        limpiarErroresFormulario('formularioRegistro');
        [campoNombre, campoEmail, campoContrasena, campoConfirmarContrasena].forEach(campo => {
            campo.classList.remove('campoInvalido');
            campo.classList.add('campoValido');
        });
        
        return true;
    }
    
    function renderizarMensajeGlobal(mensaje, esError = true) {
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
    
    function actualizarBotonCarga(estaCargando) {
        if (estaCargando) {
            botonRegistrar.disabled = true;
            botonRegistrar.textContent = 'Registrando...';
        } else {
            botonRegistrar.disabled = false;
            botonRegistrar.textContent = 'Registrar cuenta';
        }
    }
    
    async function procesarRegistro(evento) {
        evento.preventDefault();
        
        if (!validarFormularioRegistro()) {
            return;
        }
        
        actualizarBotonCarga(true);
        mensajeGlobal.style.display = 'none';
        
        const nombreVal = campoNombre.value.trim();
        const correoVal = campoEmail.value.trim();
        const contrasenaVal = campoContrasena.value;
        const confirmarVal = campoConfirmarContrasena.value;
        
        // Simular tiempo de petición de red
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Si tienes una función registrarUsuario en autenticacion.js:
        if (typeof registrarUsuario === 'function') {
            const resultado = registrarUsuario({
                nombre: nombreVal,
                email: correoVal,
                contrasena: contrasenaVal,
                confirmarContrasena: confirmarVal
            });
            
            if (resultado && resultado.exito) {
                renderizarMensajeGlobal(resultado.mensaje || 'Registro exitoso, redirigiendo...', false);
                setTimeout(() => {
                    window.location.href = 'acceder.html';
                }, 1500);
            } else {
                renderizarMensajeGlobal((resultado && resultado.mensaje) || 'Ocurrió un error al registrar', true);
                actualizarBotonCarga(false);
            }
        } else {
            // Comportamiento por defecto si no existe backend/función
            renderizarMensajeGlobal('Registro exitoso (Simulado)', false);
            setTimeout(() => {
                window.location.href = 'acceder.html';
            }, 1500);
        }
    }
    
    function alternarVisibilidadContrasena(campoInput, botonToggle) {
        const tipoActual = campoInput.type;
        
        if (tipoActual === 'password') {
            campoInput.type = 'text';
            botonToggle.textContent = '🙈';
            botonToggle.setAttribute('aria-label', 'Ocultar contraseña');
        } else {
            campoInput.type = 'password';
            botonToggle.textContent = '👁️';
            botonToggle.setAttribute('aria-label', 'Mostrar contraseña');
        }
    }
    
    function restablecerCampoEstilos(evento) {
        const campo = evento.target;
        campo.classList.remove('campoInvalido', 'campoValido');
        
        let errorDiv;
        if (campo.id === 'nombre') errorDiv = errorNombre;
        if (campo.id === 'email') errorDiv = errorEmail;
        if (campo.id === 'contrasena') errorDiv = errorContrasena;
        if (campo.id === 'confirmarContrasena') errorDiv = errorConfirmarContrasena;
        
        if(errorDiv) {
            errorDiv.textContent = '';
            errorDiv.style.display = 'none';
        }
    }
    
    // Event Listeners
    formularioRegistro.addEventListener('submit', procesarRegistro);
    
    campoNombre.addEventListener('input', restablecerCampoEstilos);
    campoEmail.addEventListener('input', restablecerCampoEstilos);
    campoContrasena.addEventListener('input', restablecerCampoEstilos);
    campoConfirmarContrasena.addEventListener('input', restablecerCampoEstilos);
    
    botonMostrarContrasena.addEventListener('click', () => {
        alternarVisibilidadContrasena(campoContrasena, botonMostrarContrasena);
    });
    
    botonMostrarConfirmacion.addEventListener('click', () => {
        alternarVisibilidadContrasena(campoConfirmarContrasena, botonMostrarConfirmacion);
    });
});
