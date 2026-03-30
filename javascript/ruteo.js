/**
 * Se ejecuta automáticamente al cargar la página
 * Detecta sesión activa y redirige a la página correspondiente
 */

// Esta función se ejecuta inmediatamente cuando el script se carga
function verificarYRedirigir() {
    console.log('Verificando sesión...');
    
    // Usamos la función de autenticación.js para verificar si hay sesión
    const sesion = obtenerSesionActiva();
    
    if (sesion) {
        // Si hay sesión activa, redirigir al dashboard
        console.log('Sesión activa encontrada. Redirigiendo a dashboard...');
        window.location.href = 'html/dashboard.html';
    } else {
        // Si no hay sesión, redirigir al login
        console.log('No hay sesión activa. Redirigiendo a login...');
        window.location.href = 'html/acceder.html';
    }
}

// Ejecutamos la función inmediatamente
verificarYRedirigir();