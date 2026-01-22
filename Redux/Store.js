import { configureStore } from "@reduxjs/toolkit";
import  reducer  from './CreateSlice';

const store = configureStore({
    reducer:{
        user:reducer
    }
})
export default store;