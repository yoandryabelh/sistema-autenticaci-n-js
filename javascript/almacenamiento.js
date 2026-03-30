/*Almacenamiento de clave*/

const CLAVE_USUARIOS = 'sistema_usuarios';
const CLAVE_SESION = 'sistema_sesion_activa';

// FUNCIONES PARA USUARIOS

/**
 * Obtiene lista de todos los usuarios registrados
 * @returns {Array} 
 */
function obtenerUsuarios() {
    const usuariosGuardados = localStorage.getItem(CLAVE_USUARIOS);
    
    if (!usuariosGuardados) {
        return [];
    }
    
    try {
        return JSON.parse(usuariosGuardados);
    } catch (error) {
        console.error('Error al parsear usuarios:', error);
        return [];
    }
}

/**
 * Guarda la lista completa de usuarios
 * @param {Array} usuarios - Lista de usuarios a guardar
 * @returns {boolean} true si se guardó correctamente
 */
function guardarUsuarios(usuarios) {
    try {
        localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuarios));
        return true;
    } catch (error) {
        console.error('Error al guardar usuarios:', error);
        return false;
    }
}

/**
 * Busca usuario por email
 * @param {string} email - Email del usuario
 * @returns {Object|null} Usuario encontrado o null
 */
function buscarUsuarioPorEmail(email) {
    const usuarios = obtenerUsuarios();
    return usuarios.find(usuario => 
        usuario.email.toLowerCase() === email.toLowerCase()
    ) || null;
}

/**
 * Verifica si un email ya está registrado
 * @param {string} email - Email a verificar
 * @returns {boolean} true si existe
 */
function emailExiste(email) {
    return buscarUsuarioPorEmail(email) !== null;
}

/**
 * Crea un nuevo usuario en el sistema
 * @param {Object} datosUsuario - { nombre, email, contrasena }
 * @returns {Object} Usuario creado con id y fechaRegistro
 */
function crearUsuario(datosUsuario) {
    if (emailExiste(datosUsuario.email)) {
        throw new Error('El email ya está registrado');
    }
    
    const usuarios = obtenerUsuarios();
    
    const nuevoUsuario = {
        id: generarIdUnico(),
        nombre: datosUsuario.nombre.trim(),
        email: datosUsuario.email.toLowerCase(),
        contrasena: hashSimulado(datosUsuario.contrasena),
        fechaRegistro: new Date().toISOString()
    };
    
    usuarios.push(nuevoUsuario);
    
    if (!guardarUsuarios(usuarios)) {
        throw new Error('Error al guardar el usuario');
    }
    
    return nuevoUsuario;
}

/**
 * Genera ID único para cada usuario
 * @returns {string} ID formato: usuario_timestamp_aleatorio
 */
function generarIdUnico() {
    const timestamp = Date.now();
    const aleatorio = Math.random().toString(36).substring(2, 8);
    return `usuario_${timestamp}_${aleatorio}`;
}

// FUNCIONES PARA SESIÓN


/**
 * Obtiene la sesión activa actual
 * Busca primero en localStorage, luego en sessionStorage
 * @returns {Object|null} Objeto de sesión o null
 */
function obtenerSesionActiva() {
    // Buscar en localStorage
    const sesionLocal = localStorage.getItem(CLAVE_SESION);
    if (sesionLocal) {
        try {
            return JSON.parse(sesionLocal);
        } catch (error) {
            console.error('Error al parsear sesión localStorage:', error);
        }
    }
    
    // Buscar en sessionStorage
    const sesionSession = sessionStorage.getItem(CLAVE_SESION);
    if (sesionSession) {
        try {
            return JSON.parse(sesionSession);
        } catch (error) {
            console.error('Error al parsear sesión sessionStorage:', error);
        }
    }
    
    return null;
}

/**
 * Verifica si hay una sesión activa
 * @returns {boolean} true si hay sesión activa
 */
function haySesionActiva() {
    return obtenerSesionActiva() !== null;
}

/**
 * Guarda la sesión del usuario
 * @param {Object} usuario - Usuario que inicia sesión
 * @param {boolean} recordarSesion - true: localStorage, false: sessionStorage
 * @returns {boolean} true si se guardó correctamente
 */
function guardarSesion(usuario, recordarSesion = false) {
    const objetoSession = {
        idUsuario: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        fechaInicio: new Date().toISOString()
    };
    
    const sesionString = JSON.stringify(objetoSession);
    
    try {
        if (recordarSesion) {
            localStorage.setItem(CLAVE_SESION, sesionString);
            sessionStorage.removeItem(CLAVE_SESION);
        } else {
            sessionStorage.setItem(CLAVE_SESION, sesionString);
            localStorage.removeItem(CLAVE_SESION);
        }
        return true;
    } catch (error) {
        console.error('Error al guardar sesión:', error);
        return false;
    }
}

/**
 * Elimina la sesión activa (cierra sesión)
 * @returns {boolean} true si se eliminó correctamente
 */
function eliminarSesion() {
    try {
        localStorage.removeItem(CLAVE_SESION);
        sessionStorage.removeItem(CLAVE_SESION);
        return true;
    } catch (error) {
        console.error('Error al eliminar sesión:', error);
        return false;
    }
}

/**
 * Valida credenciales de inicio de sesión
 * @param {string} email - Email del usuario
 * @param {string} contrasena - Contraseña ingresada
 * @returns {Object|null} Usuario si es válido, null si no
 */
function validarCredenciales(email, contrasena) {
    const usuario = buscarUsuarioPorEmail(email);
    
    if (!usuario) {
        return null;
    }
    
    if (compararHashSimulado(contrasena, usuario.contrasena)) {
        return usuario;
    }
    
    return null;
}