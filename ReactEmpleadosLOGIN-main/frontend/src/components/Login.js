import React, { useState } from 'react';
import axios from 'axios';

// El componente recibe por props la función onLogin para avisar cuando el usuario inicia sesión exitosamente
function Login({ onLogin }) {
  const [email, setEmail] = useState('');         // Estado para el email
  const [telefono, setTelefono] = useState('');   // Estado para el teléfono
  const [error, setError] = useState('');         // Estado para mostrar errores

  // Esta función se ejecuta cuando el usuario envía el formulario
  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post('http://localhost:5001/api/usuarios/login', { 
      email, 
      telefono 
    });
    
    onLogin(res.data.user);
  } catch (err) {
    setError('Email o teléfono incorrectos');
  }
};


  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Correo"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <input
        type="tel"
        placeholder="Teléfono"
        value={telefono}
        onChange={e => setTelefono(e.target.value)}
        required
      />
      <button type="submit">Iniciar sesión</button>
      {error && <div style={{ color: "red" }}>{error}</div>}
    </form>
  );
}

export default Login;
