import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import CartItem from "../../interfaces/store/cart/cartItem";
import CartState from "../../interfaces/store/cart/carttState";

const initialState: CartState = {
  cartItem: [],
  totalQuantity: 0,
  totalPrice: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      state.cartItem.push(action.payload);
      state.totalPrice += action.payload.total;
      state.totalQuantity += action.payload.quantity;
    },
    removeFromCart: (state, action: PayloadAction<CartItem>) => {
      console.log("product removed to cart");
      state.cartItem = state.cartItem.filter(
        (item) => item.id !== action.payload.id
      );
      state.totalPrice -= action.payload.total;
      state.totalQuantity -= action.payload.quantity;
    },
    clearCart: (state) => {
      state.cartItem = [];
      state.totalPrice = 0;
      state.totalQuantity = 0;
    },
    updateQuantity: (state, action: PayloadAction<Record<string, number>>) => {
      state.cartItem = state.cartItem.map((item) => {
        if (
          item.id === action.payload.product_id &&
          item?.selectedProductAttribute?.id ===
            action.payload.product_attribute_id
        ) {
          return {
            ...item,
            quantity: action.payload.quantity,
            total: action.payload.quantity * item.price,
          };
        } else {
          return item;
        }
      });
      // state.totalPrice += action.payload.quantity
      state.totalPrice = state.cartItem.reduce(
        (acc, item) => acc + item.total,
        0
      );
      state.totalQuantity = state.cartItem.reduce(
        (acc, item) => acc + item.quantity,
        0
      );
    },
  },
});

export const { addToCart, removeFromCart, clearCart, updateQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;
