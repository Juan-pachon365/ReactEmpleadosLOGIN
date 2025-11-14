const express = require('express');
const router = express.Router();
const db = require('../config/database');

// LOGIN 
router.post('/login', (req, res) => { // ruta POST para /login; recibe objeto de petición y respuesta
  const { email, telefono } = req.body; // extrae email y telefono del cuerpo de la petición
  db.query( // inicia una consulta a la base de datos
    'SELECT * FROM usuarios WHERE email = ? AND telefono = ?', // consulta SQL parametrizada para buscar usuario por email y teléfono
    [email, telefono], // parámetros que sustituyen los ? en la consulta (protege contra SQL injection)
    (err, results) => { // callback que maneja error o resultados de la consulta
      if (err) return res.status(500).json(err); // si hay error, responde 500 con el error
      if (results.length > 0) { // si se encontró al menos un usuario
        res.json({ success: true, user: results[0] }); // responde con éxito y datos del primer usuario encontrado
      } else { // si no se encontraron resultados
        res.status(401).json({ success: false, message: 'Email o teléfono incorrectos' }); // responde 401 con mensaje de credenciales inválidas
      }
    }
  );
});

// 1. LISTAR TODOS
router.get('/', (req, res) => {
  db.query('SELECT * FROM usuarios ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// 2. LISTAR POR ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM usuarios WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
});

// 3. CREAR
router.post('/', (req, res) => {
  const { nombre, email, telefono } = req.body;
  db.query(
    'INSERT INTO usuarios (nombre, email, telefono) VALUES (?, ?, ?)',
    [nombre, email, telefono],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Usuario creado', id: result.insertId });
    }
  );
});

// 4. ACTUALIZAR
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, email, telefono } = req.body;
  db.query(
    'UPDATE usuarios SET nombre = ?, email = ?, telefono = ? WHERE id = ?',
    [nombre, email, telefono, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Usuario actualizado' });
    }
  );
});

// 5. ELIMINAR
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM usuarios WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Usuario eliminado' });
  });
});

module.exports = router;
