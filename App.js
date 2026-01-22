import logo from './logo.svg';
import './App.css';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getusers, addUser, deleteUser, updateUser } from './Redux/CreateSlice';

const App = () => {
  const dispatch = useDispatch();
  const { users, loading } = useSelector(state => state.user);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    dispatch(getusers());
  }, [dispatch]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (name && email) {
      dispatch(addUser({ name, email, userId: 1 }));
      setName('');
      setEmail('');
    }
  };

  const handleUpdate = (user) => {
    const newName = prompt("Enter new name:", user.name);
    const newEmail = prompt("Enter new email:", user.email);
    if (newName && newEmail) {
      dispatch(updateUser({ ...user, name: newName, email: newEmail }));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      dispatch(deleteUser(id));
    }
  };

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="App">
      <div className="add-post-form">
        <h2>Add New User</h2>
        <form onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />
          <button type="submit">Add User</button>
        </form>
      </div>

      <div className="posts-container">
        {users && users.map((user) => (
          <div key={user.id} className="post-card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <button onClick={() => handleUpdate(user)}>Update</button>
            <button onClick={() => handleDelete(user.id)} style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
