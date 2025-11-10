import React, { useState } from 'react';
import axios from 'axios';

function AddUser({ onUserAdded }) {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    axios.post('http://localhost:5001/api/usuarios', form)
      .then(() => {
        alert('✅ Usuario agregado');
        onUserAdded();
      })
      .catch(err => console.error(err));
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input name="nombre" placeholder="Nombre" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <input name="telefono" placeholder="Teléfono" onChange={handleChange} />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default AddUser;
