import { useEffect, useState } from "react";
import { Box, Button, TextField } from "@mui/material";

const UserForm = ({ addUser, updateUser, isEdit, selectedUser, setIsEdit, setSelectedUser }) => {
  const [formData, setFormData] = useState({ id: "", name: "" });

  useEffect(() => {
    if (isEdit && selectedUser) {
      setFormData(selectedUser);
    } else {
      setFormData({ id: "", name: "" });
    }
  }, [isEdit, selectedUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      updateUser(formData);
    } else {
      addUser(formData);
      setFormData({ id: "", name: "" }); // Reset form after adding
    }
  };

  const handleCancel = () => {
    setIsEdit(false);
    setSelectedUser(null);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: "flex", gap: 2, mb: 3, alignItems: 'center' }}
    >
      <TextField
        label="ID"
        variant="outlined"
        size="small"
        value={formData.id}
        onChange={(e) => setFormData({ ...formData, id: e.target.value })}
        disabled={isEdit}
      />
      <TextField
        label="Name"
        variant="outlined"
        size="small"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <Button
        type="submit"
        variant="contained"
        color={isEdit ? "warning" : "primary"}
      >
        {isEdit ? "Update User" : "Add User"}
      </Button>
      {isEdit && (
        <Button
          variant="outlined"
          color="secondary"
          onClick={handleCancel}
        >
          Cancel
        </Button>
      )}
    </Box>
  );
};

export default UserForm;