import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    channelName : "",
    email : "",
    id : ""
}

const userSlice = createSlice(
    {
        name : "User",
    initialState,
    reducers : {
        setUserRedux : (state, action) => {
            return action.payload
        },
        logout : (state, action) => {
            return initialState;
        }
    }
    }
)

export const {setUserRedux, logout} = userSlice.actions;
export const userReducer = userSlice.reducer;