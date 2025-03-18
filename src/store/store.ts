import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cart'
import userReducer from '../features/user/user'
import LocalStorage from '../utils/localStorage'
import SessionStorage from '../utils/sessionStorage'

const loadState = () => {
  if(!LocalStorage.getItem('token')){
    SessionStorage.removeItem('user')
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
  },
  preloadedState: loadState(),
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch