import React, { useState, useEffect } from 'react';
import axios from 'axios';

function EditUser({ user, onUpdate, onCancel }) {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '' });

  useEffect(() => {
    if (user) {
      setForm({
        nombre: user.nombre,
        email: user.email,
        telefono: user.telefono
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5001/api/usuarios/${user.id}`, form)
      .then(() => {
        alert(" Usuario actualizado");
        onUpdate();
      })
      .catch(err => console.error(err));
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <h3>Editar Usuario</h3>
      <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Nombre" required />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
      <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Teléfono" />
      <button type="submit">Guardar Cambios</button>
      <button type="button" onClick={onCancel} style={{ marginLeft: '10px' }}>Cancelar</button>
    </form>
  );
}

export default EditUser;
