import { configureStore } from "@reduxjs/toolkit";
import customerReducer from './customerSlice';
import userReducer from './userSlice';

export const store = configureStore({
    reducer :{
        customers : customerReducer
    },
     reducer :{
        user : userReducer
    }
})