import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddUser from './AddUser';
import EditUser from './EditUser';

function UserList() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = () => {
    axios.get('http://localhost:5001/api/usuarios')
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  };

  const deleteUser = id => {
    axios.delete(`http://localhost:5001/api/usuarios/${id}`)
      .then(() => fetchUsers())
      .catch(err => console.error(err));
  };

  useEffect(() => { fetchUsers(); }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Lista de Usuarios</h2>

      {!editingUser ? (
      <AddUser onUserAdded={fetchUsers} />
      ) : (
        <EditUser user={editingUser} onUpdate={ () => { fetchUsers(); setEditingUSer(null); }} onCancel={() => setEditingUser(null)} />
      )}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th><th>Nombre</th><th>Email</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => deleteUser(u.id)}>Eliminar</button>
                 <button onClick={() => setEditingUser(u)}> Editar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;
