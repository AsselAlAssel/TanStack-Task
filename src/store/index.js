import { configureStore, createSlice } from "@reduxjs/toolkit";

// UI state: cart drawer and the "please log in" popup.
const uiSlice = createSlice({
  name: "ui",
  initialState: { cartOpen: false, loginPromptOpen: false },
  reducers: {
    toggleCart(state) {
      state.cartOpen = !state.cartOpen;
    },
    openLoginPrompt(state) {
      state.loginPromptOpen = true;
    },
    closeLoginPrompt(state) {
      state.loginPromptOpen = false;
    },
  },
});

// Logged-in user (no password). Lives in memory only: a refresh logs out.
// The cart is server data, so it is NOT here: see hooks/useCart.js.
const authSlice = createSlice({
  name: "auth",
  initialState: { user: null },
  reducers: {
    login(state, { payload }) {
      state.user = payload;
    },
    logout(state) {
      state.user = null;
    },
  },
});

export const { toggleCart, openLoginPrompt, closeLoginPrompt } = uiSlice.actions;
export const { login, logout } = authSlice.actions;

export const store = configureStore({
  reducer: {
    ui: uiSlice.reducer,
    auth: authSlice.reducer,
  },
});
