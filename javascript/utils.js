/**
 * Funciones Utilitarias Globales
 * Herramientas comunes para el proyecto
 */

/**
 * Valida si un email es válido
 * @param {string} email - Email a validar
 * @returns {boolean} true si es válido
 */
function validarEmail(email) {
  const regex = CONFIG.VALIDACION.EMAIL_REGEX;
  return regex.test(email);
}

/**
 * Valida si una contraseña es segura
 * @param {string} password - Contraseña a validar
 * @returns {Object} { valida: boolean, mensaje: string }
 */
function validarContrasena(password) {
  const minLength = CONFIG.VALIDACION.PASSWORD_MIN_LENGTH;
  
  if (!password || password.length < minLength) {
    return {
      valida: false,
      mensaje: `La contraseña debe tener al menos ${minLength} caracteres`
    };
  }
  
  // Validaciones adicionales opcionales
  const tieneNumeros = /\d/.test(password);
  const tieneMayusculas = /[A-Z]/.test(password);
  
  return {
    valida: true,
    mensaje: 'Contraseña válida',
    consejosSeguridad: {
      tieneNumeros,
      tieneMayusculas
    }
  };
}

/**
 * Valida si un nombre es válido
 * @param {string} nombre - Nombre a validar
 * @returns {boolean} true si es válido
 */
function validarNombre(nombre) {
  const minLength = CONFIG.VALIDACION.NOMBRE_MIN_LENGTH;
  return nombre && nombre.trim().length >= minLength;
}

/**
 * Muestra un mensaje de alerta personalizado
 * @param {string} mensaje - Mensaje a mostrar
 * @param {string} tipo - 'exito', 'error', 'info', 'advertencia'
 * @param {number} duracion - Milisegundos (0 = permanente)
 */
function mostrarMensaje(mensaje, tipo = 'info', duracion = 3000) {
  // Crear elemento si no existe
  let contenedor = document.getElementById('contenedorMensajes');
  if (!contenedor) {
    contenedor = document.createElement('div');
    contenedor.id = 'contenedorMensajes';
    contenedor.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      max-width: 400px;
    `;
    document.body.appendChild(contenedor);
  }

  // Crear mensaje
  const alerta = document.createElement('div');
  alerta.className = `mensaje mensaje-${tipo}`;
  alerta.textContent = mensaje;
  alerta.style.cssText = `
    padding: 12px 16px;
    margin-bottom: 10px;
    border-radius: 4px;
    font-size: 14px;
    animation: slideIn 0.3s ease-in;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  `;

  const colores = {
    exito: '#10b981',
    error: '#ef4444',
    info: '#0ea5e9',
    advertencia: '#f59e0b'
  };

  alerta.style.backgroundColor = colores[tipo] || colores.info;
  alerta.style.color = 'white';

  contenedor.appendChild(alerta);

  // Remover después de la duración
  if (duracion > 0) {
    setTimeout(() => {
      alerta.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => alerta.remove(), 300);
    }, duracion);
  }
}

/**
 * Obtiene un parámetro de la URL
 * @param {string} parametro - Nombre del parámetro
 * @returns {string|null} Valor del parámetro o null
 */
function obtenerParametroURL(parametro) {
  const params = new URLSearchParams(window.location.search);
  return params.get(parametro);
}

/**
 * Redirige a una URL con delay opcional
 * @param {string} url - URL destino
 * @param {number} delay - Milisegundos antes de redirigir
 */
function redirigir(url, delay = 0) {
  if (delay > 0) {
    setTimeout(() => {
      window.location.href = url;
    }, delay);
  } else {
    window.location.href = url;
  }
}

/**
 * Debounce para funciones
 * @param {Function} func - Función a ejecutar
 * @param {number} wait - Milisegundos de espera
 * @returns {Function} Función debounced
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle para funciones
 * @param {Function} func - Función a ejecutar
 * @param {number} limit - Milisegundos entre ejecuciones
 * @returns {Function} Función throttled
 */
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Copia texto al portapapeles
 * @param {string} texto - Texto a copiar
 * @returns {Promise<boolean>} true si se copió exitosamente
 */
async function copiarAlPortapapeles(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch (err) {
    console.error('Error al copiar:', err);
    return false;
  }
}

/**
 * Formatea una fecha
 * @param {Date|string} fecha - Fecha a formatear
 * @param {string} formato - Formato deseado (ej: 'dd/mm/yyyy')
 * @returns {string} Fecha formateada
 */
function formatearFecha(fecha, formato = 'dd/mm/yyyy') {
  const date = typeof fecha === 'string' ? new Date(fecha) : fecha;
  
  const dia = String(date.getDate()).padStart(2, '0');
  const mes = String(date.getMonth() + 1).padStart(2, '0');
  const año = date.getFullYear();
  
  return formato
    .replace('dd', dia)
    .replace('mm', mes)
    .replace('yyyy', año);
}

/**
 * Valida si el dispositivo es móvil
 * @returns {boolean} true si es móvil
 */
function esMobil() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}

/**
 * Log mejorado para desarrollo
 * @param {string} tipo - 'info', 'warn', 'error', 'success'
 * @param {string} mensaje - Mensaje a mostrar
 * @param {*} dato - Dato adicional (opcional)
 */
function log(tipo, mensaje, dato = null) {
  const estilos = {
    info: 'color: #0ea5e9; font-weight: bold;',
    warn: 'color: #f59e0b; font-weight: bold;',
    error: 'color: #ef4444; font-weight: bold;',
    success: 'color: #10b981; font-weight: bold;'
  };

  console.log(`%c[${tipo.toUpperCase()}] ${mensaje}`, estilos[tipo] || estilos.info);
  if (dato) console.log(dato);
}

/**
 * Redirige si el usuario ya está autenticado
 * @param {string} urlDestino - URL a redirigir
 */
function redirigirSiAutenticado(urlDestino = 'dashboard.html') {
  if (typeof obtenerSesionActiva === 'function') {
    const sesion = obtenerSesionActiva();
    if (sesion) {
      window.location.href = urlDestino;
    }
  }
}

/**
 * Función simulada de hash (Solo para demostración educativa, no segura)
 * @param {string} texto - Texto a encriptar
 * @returns {string} Texto convertido a Base64
 */
function hashSimulado(texto) {
  return btoa(unescape(encodeURIComponent(texto)));
}

/**
 * Compara un texto con un hash simulado
 * @param {string} texto - Texto plano
 * @param {string} hash - Hash almacenado
 * @returns {boolean} true si coinciden
 */
function compararHashSimulado(texto, hash) {
  return hashSimulado(texto) === hash;
}
