import { configureStore } from "@reduxjs/toolkit";
import countReducer from "./slice/countSlice"
import productReducer from "./slice/productSlice"
import wishReducer from "./slice/WishSlice"

const myStore = configureStore({
    reducer: {
        counter: countReducer,
        product: productReducer,  
        wishlist: wishReducer,
    }
})

export default myStore