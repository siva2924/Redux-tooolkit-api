import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getusers = createAsyncThunk('gets/getuser', async () => {
    return axios.get('https://jsonplaceholder.typicode.com/users')
        .then((res) => {
            console.log(res.data)
            return res.data
        })
        .catch((err) => {
            console.log(err.message)
        })
})

export const addUser = createAsyncThunk('users/addUser', async (initialUser) => {
    const response = await axios.post('https://jsonplaceholder.typicode.com/users', initialUser);
    return response.data;
});

export const updateUser = createAsyncThunk('users/updateUser', async (user) => {
    const response = await axios.put(`https://jsonplaceholder.typicode.com/users/${user.id}`, user);
    return response.data;
});

export const deleteUser = createAsyncThunk('users/deleteUser', async (userId) => {
    await axios.delete(`https://jsonplaceholder.typicode.com/users/${userId}`);
    return userId;
});

const UserSlice = createSlice({
    name: "users",
    initialState: {
        users: [],
        loading: false
    },
    extraReducers: (builder) => {
        builder
            .addCase(getusers.pending, (state) => {
                state.loading = true;
            })
            .addCase(getusers.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload
            })
            .addCase(getusers.rejected, (state, action) => {
                state.loading = false;
                state.users = [];
            })
            .addCase(addUser.fulfilled, (state, action) => {
                state.users.push(action.payload);
            })
            .addCase(updateUser.fulfilled, (state, action) => {
                const { id, name, email } = action.payload;
                const existingUser = state.users.find(user => user.id === id);
                if (existingUser) {
                    existingUser.name = name;
                    existingUser.email = email;
                }
            })
            .addCase(deleteUser.fulfilled, (state, action) => {
                state.users = state.users.filter(user => user.id !== action.payload);
            });
    }
})

export default UserSlice.reducer