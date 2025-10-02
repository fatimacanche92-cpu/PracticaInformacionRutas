const express = require('express');
const api = express.Router();

// Array de usuarios
let usuarios = [
    { id: 1, nombre: "Math Jhon", edad: 25 },
    { id: 2, nombre: "Ana Pérez", edad: 30 },
    { id: 3, nombre: "Carlos López", edad: 22 },
    { id: 4, nombre: "Laura Martínez", edad: 28 },
    { id: 5, nombre: "Pedro Gómez", edad: 35 }
];

// Ruta para obtener todos los usuarios (con opción de filtrado por query)
api.get('/usuarios', (req, res) => {
    const { nombre, edad } = req.query;
    let resultado = usuarios;

    if (nombre) {
        resultado = resultado.filter(u => u.nombre.toLowerCase().includes(nombre.toLowerCase()));
    }

    if (edad) {
        resultado = resultado.filter(u => u.edad === parseInt(edad));
    }

    res.json({ usuarios: resultado });
});

// Ruta para agregar un nuevo usuario
api.post('/usuarios', (req, res) => {
    const usuario = req.body;
    // Asignamos un id automático
    usuario.id = usuarios.length ? usuarios[usuarios.length - 1].id + 1 : 1;
    usuarios.push(usuario);
    res.json({ mensaje: "Usuario agregado", usuario });
});

// Ruta para obtener un usuario por id
api.get('/usuarios/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === userId);
    if (!usuario) {
        return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.json({ usuario });
});

// Ruta para eliminar un usuario por id
api.delete('/usuarios/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const index = usuarios.findIndex(u => u.id === userId);
    if (index === -1) {
        return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    const eliminado = usuarios.splice(index, 1);
    res.json({ mensaje: "Usuario eliminado", eliminado });
});

module.exports = api;
