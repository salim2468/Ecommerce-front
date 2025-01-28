import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from '@reduxjs/toolkit'
import CartItem from "../../interfaces/store/cart/cartItem";
import CartState from "../../interfaces/store/cart/carttState";

const initialState: CartState = {
  cartItem: [],
  totalQuantity: 0,
  totalPrice: 0,
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      state.cartItem.push(action.payload);
      state.totalPrice += action.payload.total;
      state.totalQuantity += action.payload.quantity;
    },
    removeFromCart: (state, action: PayloadAction<CartItem>) => {
      console.log('product removed to cart');
      state.cartItem = state.cartItem.filter((item) => item.id === action.payload.id);
      state.totalPrice -= action.payload.total;
      state.totalQuantity -= action.payload.quantity;

    },
    clearCart: (state) => {
      state.cartItem = [];
      state.totalPrice = 0;
      state.totalQuantity = 0;
    }
  }
});

export const {addToCart, removeFromCart, clearCart} = cartSlice.actions
export default cartSlice.reducer