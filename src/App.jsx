import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import EditUserModal from "./components/EditUserModel";
import "./app.css";

import { getUsers, addUser, updateUser, deleteUser } from "./services/api";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleAdd = async (user) => {
    await addUser(user);
    loadUsers();
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    loadUsers();
  };

  const handleUpdate = async (id, user) => {
    await updateUser(id, user);
    setEditUser(null);
    loadUsers();
  };
  

  return (
   <div className="app-container">
  <div className="card">
    <h1 className="title">React CRUD App</h1>

        <UserForm onAdd={handleAdd} />

        <UserTable
          users={users}
          onDelete={handleDelete}
          onEdit={setEditUser}
        />

        <EditUserModal
          user={editUser}
          onUpdate={handleUpdate}
          close={() => setEditUser(null)}
        />

      </div>
    </div>
  );
  
}

export default App;