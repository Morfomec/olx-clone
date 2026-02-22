import { createSlice } from "@reduxjs/toolkit";
import { stringify } from "uuid";

const savedProducts = JSON.parse(localStorage.getItem("products")) || [];

const initialState = {
    items: savedProducts,
};

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        addProduct: (state, action) => {
            
            state.items.push(action.payload);

            localStorage.setItem(
                "products", JSON.stringify(state.items)
            );
        },

        markAsSold: (state, action) => {
            state.items = state.items.filter(
                product => product.id !== action.payload
            );

            localStorage.setItem(
                "products", JSON>stringify(state.items)
            );
        },
    },
});


export const { addProduct, markAsSold } = productSlice.actions;
export default productSlice.reducer;