/**
 * Configuración Global del Proyecto
 * Centraliza constantes, endpoints y configuraciones
 */

const CONFIG = {
  // Información general
  APP_NAME: 'Sistema de Autenticación',
  VERSION: '1.0.0',
  
  // URLs y Endpoints
  API_BASE_URL: 'http://localhost:3000/api',
  ENDPOINTS: {
    LOGIN: '/auth/login',
    REGISTRO: '/auth/registro',
    LOGOUT: '/auth/logout',
    VERIFICAR_SESION: '/auth/verificar'
  },
  
  // Claves de LocalStorage
  STORAGE_KEYS: {
    TOKEN: 'auth_token',
    USUARIO: 'usuario_actual',
    SESION: 'sesion_activa',
    RECORDAR: 'recordar_sesion'
  },
  
  // Tiempos
  TIMEOUT_REQUEST: 5000, // ms
  EXPIRACION_SESION: 3600000, // 1 hora en ms
  
  // Validación
  VALIDACION: {
    EMAIL_REGEX: /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/,
    PASSWORD_MIN_LENGTH: 6,
    NOMBRE_MIN_LENGTH: 3
  },
  
  // Rutas
  RUTAS: {
    INDEX: '/index.html',
    LOGIN: '/html/acceder.html',
    SIGNUP: '/html/crearCuenta.html',
    DASHBOARD: '/html/dashboard.html'
  }
};

// Exportar para módulos (si se usa)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
