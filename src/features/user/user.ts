import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import User from "../../interfaces/store/user/user";
import UserState from "../../interfaces/store/user/userState";
import SessionStorage from "../../utils/sessionStorage";
import LocalStorage from "../../utils/localStorage";

const initialState: UserState = {
  user: null,
  isAuthenticated: false,
};
// set previous user state from session storage if exist
const user: UserState = JSON.parse(SessionStorage.getItem("user") ?? "null");

export const userSlice = createSlice({
  name: "cart",
  initialState: user ? { user, isAuthenticated: true } : initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      SessionStorage.setItem("user", JSON.stringify(action.payload));
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logoutUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      LocalStorage.removeItem("token");
      SessionStorage.removeItem("user");
    },
  },
});

export const { addUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
