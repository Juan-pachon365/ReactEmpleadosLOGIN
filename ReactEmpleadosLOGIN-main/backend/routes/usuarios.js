const express = require('express');
const router = express.Router();
const db = require('../config/database');

// LOGIN PRIMERO
router.post('/login', (req, res) => {
  const { email, telefono } = req.body;
  db.query(
    'SELECT * FROM usuarios WHERE email = ? AND telefono = ?',
    [email, telefono],
    (err, results) => {
      if (err) return res.status(500).json(err);
      if (results.length > 0) {
        res.json({ success: true, user: results[0] });
      } else {
        res.status(401).json({ success: false, message: 'Email o teléfono incorrectos' });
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
