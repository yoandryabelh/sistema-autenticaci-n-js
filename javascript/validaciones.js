/**
 * Módulo de Validaciones
 * Centraliza todas las validaciones del formulario
 */

/**
 * Valida un formulario completo
 * @param {Object} datos - Datos del formulario
 * @param {string} tipo - 'login' o 'registro'
 * @returns {Object} { valido: boolean, errores: {} }
 */
function validarFormulario(datos, tipo = 'login') {
  const errores = {};

  if (tipo === 'login') {
    // Validación para Login
    const emailValidation = validarEmailCampo(datos.email);
    if (!emailValidation.valido) errores.email = emailValidation.mensaje;

    const passwordValidation = validarContrasenaLogin(datos.contrasena);
    if (!passwordValidation.valido) errores.contrasena = passwordValidation.mensaje;
  } else if (tipo === 'registro') {
    // Validación para Registro
    const nameValidation = validarNombreCampo(datos.nombre);
    if (!nameValidation.valido) errores.nombre = nameValidation.mensaje;

    const emailValidation = validarEmailCampo(datos.email);
    if (!emailValidation.valido) errores.email = emailValidation.mensaje;

    const passwordValidation = validarContrasenaRegistro(datos.contrasena);
    if (!passwordValidation.valido) errores.contrasena = passwordValidation.mensaje;

    const confirmValidation = validarConfirmacionContrasena(
      datos.contrasena,
      datos.confirmarContrasena
    );
    if (!confirmValidation.valido) errores.confirmarContrasena = confirmValidation.mensaje;
  }

  return {
    valido: Object.keys(errores).length === 0,
    errores
  };
}

/**
 * Valida el campo de email
 * @param {string} email - Email a validar
 * @returns {Object} { valido: boolean, mensaje: string }
 */
function validarEmailCampo(email) {
  if (!email || email.trim() === '') {
    return {
      valido: false,
      mensaje: 'El correo electrónico es obligatorio'
    };
  }

  if (!validarEmail(email)) {
    return {
      valido: false,
      mensaje: 'Por favor, ingresa un correo electrónico válido'
    };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida el campo de nombre
 * @param {string} nombre - Nombre a validar
 * @returns {Object} { valido: boolean, mensaje: string }
 */
function validarNombreCampo(nombre) {
  if (!nombre || nombre.trim() === '') {
    return {
      valido: false,
      mensaje: 'El nombre es obligatorio'
    };
  }

  if (!validarNombre(nombre)) {
    return {
      valido: false,
      mensaje: `El nombre debe tener al menos ${CONFIG.VALIDACION.NOMBRE_MIN_LENGTH} caracteres`
    };
  }

  // Valida que solo contenga letras, espacios y guiones
  if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s\-]+$/.test(nombre)) {
    return {
      valido: false,
      mensaje: 'El nombre solo puede contener letras, espacios y guiones'
    };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida contraseña en login
 * @param {string} contrasena - Contraseña a validar
 * @returns {Object} { valido: boolean, mensaje: string }
 */
function validarContrasenaLogin(contrasena) {
  if (!contrasena || contrasena === '') {
    return {
      valido: false,
      mensaje: 'La contraseña es obligatoria'
    };
  }

  if (contrasena.length < CONFIG.VALIDACION.PASSWORD_MIN_LENGTH) {
    return {
      valido: false,
      mensaje: `La contraseña debe tener al menos ${CONFIG.VALIDACION.PASSWORD_MIN_LENGTH} caracteres`
    };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida contraseña en registro (más estricta)
 * @param {string} contrasena - Contraseña a validar
 * @returns {Object} { valido: boolean, mensaje: string }
 */
function validarContrasenaRegistro(contrasena) {
  if (!contrasena || contrasena === '') {
    return {
      valido: false,
      mensaje: 'La contraseña es obligatoria'
    };
  }

  if (contrasena.length < 8) {
    return {
      valido: false,
      mensaje: 'La contraseña debe tener al menos 8 caracteres'
    };
  }

  if (!/\d/.test(contrasena)) {
    return {
      valido: false,
      mensaje: 'La contraseña debe contener al menos un número'
    };
  }

  if (!/[A-Z]/.test(contrasena)) {
    return {
      valido: false,
      mensaje: 'La contraseña debe contener al menos una mayúscula'
    };
  }

  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(contrasena)) {
    return {
      valido: false,
      mensaje: 'La contraseña debe contener al menos un carácter especial'
    };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida que las contraseñas coincidan
 * @param {string} contrasena - Contraseña
 * @param {string} confirmar - Confirmación
 * @returns {Object} { valido: boolean, mensaje: string }
 */
function validarConfirmacionContrasena(contrasena, confirmar) {
  if (!confirmar || confirmar === '') {
    return {
      valido: false,
      mensaje: 'La confirmación de contraseña es obligatoria'
    };
  }

  if (contrasena !== confirmar) {
    return {
      valido: false,
      mensaje: 'Las contraseñas no coinciden'
    };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Muestra errores en el formulario
 * @param {Object} errores - Objeto con errores por campo
 * @param {string} prefix - Prefijo de los IDs (ej: 'errorEmail')
 */
function mostrarErroresFormulario(errores, prefix = 'error') {
  // Limpiar todos los errores
  document.querySelectorAll('[id^="' + prefix + '"]').forEach(el => {
    el.textContent = '';
    el.style.display = 'none';
  });

  // Mostrar nuevos errores
  Object.entries(errores).forEach(([campo, mensaje]) => {
    const elementoError = document.getElementById(prefix + capitalizarPrimera(campo));
    if (elementoError) {
      elementoError.textContent = mensaje;
      elementoError.style.display = 'block';
    }
  });
}

/**
 * Limpia los errores de un formulario
 * @param {string} formularioId - ID del formulario
 */
function limpiarErroresFormulario(formularioId) {
  const formulario = document.getElementById(formularioId);
  if (formulario) {
    formulario.querySelectorAll('[class$="Error"]').forEach(el => {
      el.textContent = '';
      el.style.display = 'none';
    });
  }
}

/**
 * Capitaliza la primera letra de una palabra
 * @param {string} palabra - Palabra a capitalizar
 * @returns {string} Palabra capitalizada
 */
function capitalizarPrimera(palabra) {
  return palabra.charAt(0).toUpperCase() + palabra.slice(1);
}
