import React, { useState } from 'react';
import UserList from './components/UserList';
import Login from './components/Login';

function App() {
  // Estado para guardar si el usuario ya hizo login
  const [usuario, setUsuario] = useState(null);

  if (!usuario) {
    // Si NO hay usuario, muestra solo el login
    return (
      <div>
        <h1>React + MySQL Example</h1>
        <Login onLogin={setUsuario} />
      </div>
    );
  }

  // Si sí hay usuario, muestra la lista de usuarios y un mensaje de bienvenida
  return (
    <div>
      <h1>¡Bienvenido, {usuario.nombre}!</h1>
      <UserList />
    </div>
  );
}

export default App;
