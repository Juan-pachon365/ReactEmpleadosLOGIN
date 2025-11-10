import React, { useState } from 'react';
import UserList from './components/UserList';
import Login from './components/Login';

function App() {
  // Guarda el usuario que hizo login (por defecto es null)
  const [usuario, setUsuario] = useState(null);

  // Si no hay usuario, muestra el login
  if (!usuario) {
    return (
      <div>
        <h1>React + MySQL Example</h1>
        <Login onLogin={setUsuario} />
      </div>
    );
  }

  // Si hay usuario, muestra la lista de usuarios
  return (
    <div>
      <h1>¡Bienvenido, {usuario.nombre}!</h1>
      <UserList />
    </div>
  );
}

export default App;
