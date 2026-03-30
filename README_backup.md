# Sistema de Autenticación - Documentación

Una aplicación web de autenticación moderna con HTML5, CSS3 y JavaScript vanilla.

## 📋 Estructura del Proyecto

```
login-app/
├── config.js                      # Configuración global
├── README.md                      # Este archivo
│
├── assets/
│   ├── images/                    # Imágenes del proyecto
│   ├── fonts/                     # Fuentes custom
│   └── icons/                     # Iconos SVG
│
├── css/
│   ├── variables.css              # Colores, tamaños, espaciado
│   ├── base.css                   # Estilos globales y reset
│   ├── auth.css                   # Estilos de autenticación
│   ├── acceder-crear.css          # Estilos específicos de formularios
│   ├── redirigiendo.css           # Estilos de carga
│   └── responsive.css             # Media queries
│
├── html/
│   ├── index.html                 # Página de redireccionamiento
│   ├── acceder.html               # Página de login
│   ├── crearCuenta.html           # Página de registro
│   └── dashboard.html             # Panel del usuario
│
├── javascript/
│   ├── config.js                  # Configuración centralizada
│   ├── almacenamiento.js          # Gestión de localStorage
│   ├── autenticacion.js           # Lógica de autenticación
│   ├── ruteo.js                   # Sistema de rutas
│   ├── utils.js                   # Funciones utilitarias
│   └── validaciones.js            # Validaciones de formularios
│
└── diagrama-proyecto/
    └── diagrama.txt
```

## 🚀 Funcionalidades

- ✅ Autenticación de usuarios
- ✅ Sistema de registro
- ✅ Verificación automática de sesión
- ✅ Almacenamiento seguro de datos (localStorage)
- ✅ Validación de formularios en tiempo real
- ✅ Diseño responsivo (Mobile-first)
- ✅ Interfaz moderna y limpia

## 🎨 Características de Diseño

### Variables CSS Incluidas:
- **Colores**: Tema completo de colores primarios, secundarios y estados
- **Tipografía**: Sistema de escalas de tamaño de fuente
- **Espaciado**: Escala coherente de márgenes y paddings
- **Bordes**: Radio de borde consistente
- **Sombras**: Niveles de sombra para profundidad
- **Transiciones**: Duraciones estándar para animaciones

### Responsive Breakpoints:
- **Mobile**: Hasta 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+
- **Landscape**: Orientación horizontal

## 📝 Archivos Principales

### config.js
Centraliza toda la configuración del proyecto:
- URLs y endpoints
- Claves de almacenamiento
- Configuración de validación
- Rutas de la aplicación

**Uso:**
```javascript
console.log(CONFIG.APP_NAME);
console.log(CONFIG.STORAGE_KEYS.TOKEN);
```

### javascript/utils.js
Utilidades comunes del proyecto:
- `validarEmail()` - Valida formato de email
- `validarContrasena()` - Valida seguridad de contraseña
- `mostrarMensaje()` - Muestra alertas personalizadas
- `redirigir()` - Redirige con delay
- `debounce()` y `throttle()` - Optimización de funciones
- `formatearFecha()` - Formatea fechas
- `esMobil()` - Detecta dispositivo

### javascript/validaciones.js
Validaciones específicas del dominio:
- `validarFormulario()` - Valida formularios completos
- `validarEmailCampo()` - Valida campo de email
- `validarNombreCampo()` - Valida campo de nombre
- `validarContrasenaLogin()` - Validación simple de contraseña
- `validarContrasenaRegistro()` - Validación estricta
- `mostrarErroresFormulario()` - Muestra errores en UI

## 🔧 Configuración

### Editar Configuración Global
Abre `config.js` y ajusta según necesites:

```javascript
const CONFIG = {
  API_BASE_URL: 'http://localhost:3000/api',
  TIMEOUT_REQUEST: 5000,
  // ... más configuraciones
};
```

### Variables CSS
Abre `css/variables.css` para cambiar:
- Colores corporativos
- Tipografía
- Espaciado
- Transiciones

## 📱 Uso

1. **Página de Inicio** (`index.html`):
   - Verifica si hay sesión activa
   - Redirige a login o dashboard automáticamente

2. **Login** (`html/acceder.html`):
   - Formulario de autenticación
   - Validación en tiempo real
   - Opción de recordar sesión

3. **Registro** (`html/crearCuenta.html`):
   - Crear nueva cuenta
   - Validación de contraseña fuerte
   - Confirmación de contraseña

4. **Dashboard** (`html/dashboard.html`):
   - Panel del usuario autenticado
   - Información de cuenta
   - Opción de cerrar sesión

## 🔐 Almacenamiento

Los datos se guardan en `localStorage` bajo las claves configuradas en `config.js`:
- `auth_token` - Token de autenticación
- `usuario_actual` - Datos del usuario
- `sesion_activa` - Indica si hay sesión
- `recordar_sesion` - Preferencia de recordar

**Nota:** Para seguridad en producción, usar JWT y almacenar tokens en httpOnly cookies.

## 🎯 Próxima Implementación

1. Crear `html/crearCuenta.html` (página de registro)
2. Implementar validaciones en tiempo real
3. Conectar con backend/API
4. Agregar iconografía en `assets/icons/`
5. Implementar modo oscuro
6. Testing automático

## 📚 Mejores Prácticas Aplicadas

✅ Separación de responsabilidades (HTML, CSS, JS)
✅ Código modular y reutilizable
✅ Variables CSS para consistencia
✅ Mobile-first responsive design
✅ Validación de entrada
✅ Mensajes de error claros
✅ Código comentado y documentado
✅ Sin dependencias externas (vanilla JS)

## 🤝 Contribuciones

Para mantener la calidad del código:
- Sigue la estructura de carpetas
- Documenta funciones con JSDoc
- Usa nombres variables descriptivos
- Mantén los estilos en CSS variables

## 📄 Licencia

Este proyecto es de código abierto.

---

**Crear: 27 de Marzo de 2026**
**Versión: 1.0.0**
