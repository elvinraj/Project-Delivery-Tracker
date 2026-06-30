import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  List,
  ListItem,
  Typography,
} from "@mui/material";

import { useQuery, useMutation } from "@apollo/client/react";

import {
  GET_USERS,
  ADD_USER,
  UPDATE_USER,
  DELETE_USER,
} from "../../graphQL/userQueries";

// .................................Redux........................//
import type { RootState } from "../../app/store";
import { useSelector, useDispatch } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
} from "../../features/counter/counterSlice";

type User = {
  id: string;
  name: string;
  email: string;
};

type GetUsersResponse = {
  users: User[];
};

function Basic() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();
  const { loading, error, data, refetch } =
    useQuery<GetUsersResponse>(GET_USERS);

  const [addUser] = useMutation(ADD_USER);
  const [updateUser] = useMutation(UPDATE_USER);
  const [deleteUser] = useMutation(DELETE_USER);

  const [form, setForm] = useState({ name: "", email: "", id: "" });

  const handleSubmit = async () => {
    if (form?.id) {
      await updateUser({ variables: form });
    } else {
      await addUser({ variables: form });
    }
    setForm({ name: "", email: "", id: "" });
    refetch();
  };

  const handleEdit = (user: User) => {
    setForm(user);
  };

  const handleDelete = async (id: string) => {
    await deleteUser({ variables: { id } });
    refetch();
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;
  console.log("*******", error);
  return (
    <Container>
      <Typography variant="h4">User Management</Typography>

      {/* FORM */}
      <TextField
        label="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        fullWidth
        margin="normal"
      />

      <TextField
        label="Email"
        value={form?.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        fullWidth
        margin="normal"
      />

      <Button variant="contained" onClick={handleSubmit}>
        {form.id ? "Update" : "Add"}
      </Button>

      {/* LIST */}
      <List>
        {data?.users?.map((user) => (
          <ListItem key={user.id}>
            <div style={{ flex: 1 }}>
              {user?.name} - {user?.email}
            </div>

            <Button onClick={() => handleEdit(user)}>Edit</Button>

            <Button color="error" onClick={() => handleDelete(user.id)}>
              Delete
            </Button>
          </ListItem>
        ))}
      </List>
      <button
        aria-label="Increment value"
        onClick={() => dispatch(increment())}
      >
        Increment
      </button>
      <span>{count}</span>
      <button
        aria-label="Decrement value"
        onClick={() => dispatch(decrement())}
      >
        Decrement
      </button>
      <button
        aria-label="Increment by value"
        onClick={() => dispatch(incrementByAmount(5))}
      >
        Inc By 5
      </button>
    </Container>
  );
}

export default Basic;
