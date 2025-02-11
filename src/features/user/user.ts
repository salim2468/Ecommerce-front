import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import User from "../../interfaces/store/user/user";
import UserState from "../../interfaces/store/user/userState";

const initialState: UserState = {
  user: null,
  isAuthenticated: false,
};
// set previous cart item state from session storage if exist
// const cartItem: UserState =
//   JSON.parse(SessionStorage.getItem("cart") ?? "null") ?? initialState;

export const userSlice = createSlice({
  name: "cart",
  initialState: initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      // SessionStorage.setItem('cart', JSON.stringify(state));
      console.log('user = ', action.payload);
      
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logoutUser: (state) => {
        state.user = null;
        state.isAuthenticated = false;
    }
  },
});

export const { addUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
