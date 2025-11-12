import { createSlice } from "@reduxjs/toolkit";



const countSlice = createSlice({
    name: "counter",
    initialState: {
        timer: 3,
        color: ""
        
    },
    reducers: {
        increment: (state) => {
            state.timer += 1;
        },
        minus: (tik) => {
            tik.timer --- 1;
            if(tik.timer < 0){
                timer(0)
            }
        },
        send: (state,action) => {
            state.timer += action.payload
        },
        addColor: (state,action) => {
            state.color = action.payload
        },
        addColor1: (state,action1) => {
            state.color1 = action1.payload
        },
    }
})

export const {increment, minus, send, addColor,addColor1} = countSlice.actions;

export default countSlice.reducer;