import { Box } from "@mui/material";
import UserForm from "./UserForm";
import UserTable from "./UserTable";
import Axios from "axios";
import { useEffect, useState } from "react";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null); // Use null for no selection
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = () => {
    Axios.get("http://localhost:3001/api/users")
      .then((response) => {
        setUsers(response?.data?.response || []);
      })
      .catch((error) => {
        console.error("Axios error:", error);
      });
  };

  const addUser = (data) => {
    const payload = { id: data.id, name: data.name };
    Axios.post("http://localhost:3001/api/createusers", payload)
      .then(() => {
        getUsers();
      })
      .catch((error) => {
        console.error("Axios error:", error);
      });
  };

  const updateUser = (data) => {
    const payload = { id: data.id, name: data.name };
    Axios.post("http://localhost:3001/api/updateusers", payload)
      .then(() => {
        getUsers();
        setIsEdit(false);
        setSelectedUser(null); // Clear selection
      })
      .catch((error) => {
        console.error("Axios error:", error);
      });
  };

  const deleteUser = (user) => {
    // Assuming API needs id and name, like other calls
    const payload = { id: user.id, name: user.name };
    Axios.post("http://localhost:3001/api/deleteusers", payload)
      .then(() => {
        getUsers();
        // If deleting the user being edited, reset form
        if (selectedUser && selectedUser.id === user.id) {
          setIsEdit(false);
          setSelectedUser(null);
        }
      })
      .catch((error) => {
        console.error("Axios error:", error);
      });
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsEdit(true);
  };

  return (
    <Box sx={{ p: 3 }}>
      <UserForm
        addUser={addUser}
        updateUser={updateUser}
        isEdit={isEdit}
        selectedUser={selectedUser}
        setIsEdit={setIsEdit}
        setSelectedUser={setSelectedUser}
      />
      <UserTable
        rows={users}
        editUser={handleEditUser}
        deleteUser={deleteUser}
      />
    </Box>
  );
};

export default Users;