// Importa React y el hook useState para manejar estado local del componente
import React, { useState } from 'react';
// Importa axios para hacer solicitudes HTTP al backend
import axios from 'axios';

// Declara el componente funcional Login que recibe una prop onLogin
function Login({ onLogin }) {
  // Estado local para el email ingresado
  const [email, setEmail] = useState('');
  // Estado local para el teléfono ingresado
  const [telefono, setTelefono] = useState('');
  // Estado local para almacenar y mostrar mensajes de error
  const [error, setError] = useState('');

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = async (e) => {
    // Previene el comportamiento por defecto del formulario (recargar la página)
    e.preventDefault();
    try {
      // Envía una petición POST al endpoint de login con email y telefono
      const res = await axios.post('http://localhost:5001/api/usuarios/login', {
        email,
        telefono
      });

      // Si la respuesta es exitosa, llama a onLogin pasando el usuario recibido
      onLogin(res.data.user);
    } catch (err) {
      // Si ocurre un error (credenciales incorrectas u otro), actualiza el estado de error
      setError('Email o teléfono incorrectos');
    }
  };

  // Renderiza el formulario de inicio de sesión
  return (
    <form className="login-form" onSubmit={handleSubmit}>
      {/* Título centrado del formulario */}
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>Iniciar sesión</h2>

      {/* Campo de entrada para el correo electrónico */}
      <input
        type="email"
        placeholder="Correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      {/* Campo de entrada para el teléfono */}
      <input
        type="tel"
        placeholder="Teléfono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
        required
      />

      {/* Botón para enviar el formulario */}
      <button type="submit">Iniciar sesión</button>

      {/* Muestra el mensaje de error si existe */}
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
    </form>
  );
}

// Exporta el componente para poder usarlo en otras partes de la aplicación
export default Login;
