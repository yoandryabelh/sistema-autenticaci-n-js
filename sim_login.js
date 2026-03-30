const fs = require('fs');

// Mock localStorage
global.localStorage = {
  data: {},
  getItem: function(key) { return this.data[key] || null; },
  setItem: function(key, val) { this.data[key] = String(val); },
  removeItem: function(key) { delete this.data[key]; }
};

const CLAVE_USUARIOS = 'sistema_usuarios';
const CLAVE_SESION = 'sistema_sesion_activa';

function obtenerUsuarios() {
    const usuariosGuardados = localStorage.getItem(CLAVE_USUARIOS);
    if (!usuariosGuardados) return [];
    try { return JSON.parse(usuariosGuardados); } catch (e) { return []; }
}
function guardarUsuarios(usuarios) {
    try { localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuarios)); return true; } catch (e) { return false; }
}
function buscarUsuarioPorEmail(email) {
    const usuarios = obtenerUsuarios();
    return usuarios.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}
function emailExiste(email) { return buscarUsuarioPorEmail(email) !== null; }
function generarIdUnico() { return 'id_123'; }

function crearUsuario(datosUsuario) {
    if (emailExiste(datosUsuario.email)) throw new Error('El email ya está registrado');
    const usuarios = obtenerUsuarios();
    const nuevoUsuario = {
        id: generarIdUnico(),
        nombre: datosUsuario.nombre.trim(),
        email: datosUsuario.email.toLowerCase(),
        contrasena: datosUsuario.contrasena,
        fechaRegistro: new Date().toISOString()
    };
    usuarios.push(nuevoUsuario);
    if (!guardarUsuarios(usuarios)) throw new Error('Error al guardar');
    return nuevoUsuario;
}

function validarCredenciales(email, contrasena) {
    const usuario = buscarUsuarioPorEmail(email);
    if (!usuario) return null;
    if (usuario.contrasena === contrasena) return usuario;
    return null;
}

function iniciarSesion(email, contrasena) {
    const emailLimpio = email.trim().toLowerCase();
    const usuario = validarCredenciales(emailLimpio, contrasena);
    if (!usuario) return { exito: false, mensaje: 'Correo o contraseña incorrectos' };
    return { exito: true };
}

// SIMULATION
const datosRegistro = {
    nombre: "Juan Perez",
    email: "juan@example.com",
    contrasena: "123456",
    confirmarContrasena: "123456"
};
// Register
const usuarioCreado = crearUsuario(datosRegistro);
console.log("Registered:", usuarioCreado);

// Login
const res = iniciarSesion("juan@example.com", "123456");
console.log("Login result:", res);

// What if there was trailing space in the email on register?
// The JS logic triggers: `email: correoVal` where correoVal is already trimmed!
