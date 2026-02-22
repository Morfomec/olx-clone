import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    items: [],
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existing = state.items.find(
                item => item.id === action.payload.id
            );

            if (existing) {
                existing.qty = (existing.qty || 1) + 1;
            } else {
                state.items.push({
                ...action.payload,
                qty: action.payload.qty || 1
                });
            }
        },

        removeFromCart: (state, action) => {
            state.items = state.items.filter(
                item => item.id !== action.payload
            );
        },

        clearCart: (state) => {
            state.items = [];
        },
    },
});


export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

