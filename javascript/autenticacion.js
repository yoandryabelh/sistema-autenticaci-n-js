/**Módulo de Autenticación
 * Coordina las operaciones de registro, login, logout y verificación de sesión
 * Depende de almacenamiento.js para las operaciones de bajo nivel
 */

// Registro de usuarios
// ============================================

/**
 * Registra un nuevo usuario en el sistema
 * @param {Object} datosRegistro - Datos del formulario de registro
 * @param {string} datosRegistro.nombre - Nombre completo
 * @param {string} datosRegistro.email - Correo electrónico
 * @param {string} datosRegistro.contrasena - Contraseña
 * @param {string} datosRegistro.confirmarContrasena - Confirmación de contraseña
 * @returns {Object} { exito: boolean, mensaje: string, usuario?: Object }
 */

function registrarUsuario(datosRegistro) {
    
    // Validar campos obligatorios
    if (!datosRegistro.nombre || datosRegistro.nombre.trim() === '') {
        return { exito: false, mensaje: 'El nombre es obligatorio' };
    }
    
    if (!datosRegistro.email || datosRegistro.email.trim() === '') {
        return { exito: false, mensaje: 'El correo electrónico es obligatorio' };
    }
    
    if (!datosRegistro.contrasena || datosRegistro.contrasena === '') {
        return { exito: false, mensaje: 'La contraseña es obligatoria' };
    }
    
    if (!datosRegistro.confirmarContrasena || datosRegistro.confirmarContrasena === '') {
        return { exito: false, mensaje: 'Debes confirmar tu contraseña' };
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (!emailRegex.test(datosRegistro.email)) {
        return { exito: false, mensaje: 'Ingresa un correo electrónico válido' };
    }
    
    // Validar que las contraseñas coincidan
    if (datosRegistro.contrasena !== datosRegistro.confirmarContrasena) {
        return { exito: false, mensaje: 'Las contraseñas no coinciden' };
    }
    
    // Validar longitud de contraseña (mínimo 6 caracteres)
    if (datosRegistro.contrasena.length < 6) {
        return { exito: false, mensaje: 'La contraseña debe tener al menos 6 caracteres' };
    }
    
    // Validar longitud del nombre (mínimo 3 caracteres)
    if (datosRegistro.nombre.trim().length < 3) {
        return { exito: false, mensaje: 'El nombre debe tener al menos 3 caracteres' };
    }
    
    // Intentar crear el usuario (puede fallar si el email ya existe)
    try {
        const usuarioCreado = crearUsuario({
            nombre: datosRegistro.nombre,
            email: datosRegistro.email,
            contrasena: datosRegistro.contrasena
        });
        
        return {
            exito: true,
            mensaje: '¡Cuenta creada exitosamente! Ahora puedes iniciar sesión.',
            usuario: usuarioCreado
        };
        
    } catch (error) {
        return {
            exito: false,
            mensaje: error.message || 'Error al crear la cuenta. Intenta nuevamente.'
        };
    }
}

// ============================================
// INICIO DE SESIÓN
// ============================================

/**
 * Inicia sesión con credenciales
 * @param {string} email - Correo electrónico
 * @param {string} contrasena - Contraseña
 * @param {boolean} recordarSesion - true: localStorage, false: sessionStorage
 * @returns {Object} { exito: boolean, mensaje: string, usuario?: Object }
 */
function iniciarSesion(email, contrasena, recordarSesion = false) {
    // Validar campos obligatorios
    if (!email || email.trim() === '') {
        return { exito: false, mensaje: 'Ingresa tu correo electrónico' };
    }
    
    if (!contrasena || contrasena === '') {
        return { exito: false, mensaje: 'Ingresa tu contraseña' };
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return { exito: false, mensaje: 'Ingresa un correo electrónico válido' };
    }
    
    // Limpiar email y validar credenciales
    const emailLimpio = email.trim().toLowerCase();
    const usuario = validarCredenciales(emailLimpio, contrasena);
    
    if (!usuario) {
        return { exito: false, mensaje: 'Correo o contraseña incorrectos' };
    }
    
    // Guardar sesión con el método de persistencia elegido
    const sesionGuardada = guardarSesion(usuario, recordarSesion);
    
    if (!sesionGuardada) {
        return { exito: false, mensaje: 'Error al iniciar sesión. Intenta nuevamente.' };
    }
    
    return {
        exito: true,
        mensaje: '¡Inicio de sesión exitoso! Redirigiendo...',
        usuario: usuario
    };
}

// ============================================
// CIERRE DE SESIÓN
// ============================================

/**
 * Cierra la sesión actual
 * @returns {Object} { exito: boolean, mensaje: string }
 */
function cerrarSesion() {
    try {
        const sesionEliminada = eliminarSesion();
        
        if (sesionEliminada) {
            return { exito: true, mensaje: 'Sesión cerrada exitosamente' };
        } else {
            return { exito: false, mensaje: 'Error al cerrar sesión' };
        }
    } catch (error) {
        console.error('Error en cerrarSesion:', error);
        return { exito: false, mensaje: 'Error al cerrar sesión' };
    }
}

// ============================================
// VERIFICACIÓN DE SESIÓN
// ============================================

/**
 * Verifica si hay una sesión activa
 * @returns {Object} { activa: boolean, usuario?: Object }
 */
function verificarSesion() {
    const sesion = obtenerSesionActiva();
    
    if (sesion) {
        return {
            activa: true,
            usuario: {
                id: sesion.idUsuario,
                nombre: sesion.nombre,
                email: sesion.email
            }
        };
    }
    
    return { activa: false, usuario: null };
}

/**
 * Obtiene los datos del usuario actualmente autenticado
 * @returns {Object|null} Datos del usuario o null si no hay sesión
 */
function obtenerUsuarioActual() {
    const sesion = obtenerSesionActiva();
    
    if (!sesion) {
        return null;
    }
    
    return {
        id: sesion.idUsuario,
        nombre: sesion.nombre,
        email: sesion.email
    };
}