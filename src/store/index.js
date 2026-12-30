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

// Only product ids live here. Names and prices come from React Query.
const cartSlice = createSlice({
  name: "cart",
  initialState: { ids: [] },
  reducers: {
    addToCart(state, { payload }) {
      if (!state.ids.includes(payload)) state.ids.push(payload);
    },
    removeFromCart(state, { payload }) {
      state.ids = state.ids.filter((id) => id !== payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(authSlice.actions.logout, (state) => {
      state.ids = [];
    });
  },
});

export const { toggleCart, openLoginPrompt, closeLoginPrompt } = uiSlice.actions;
export const { login, logout } = authSlice.actions;
export const { addToCart, removeFromCart } = cartSlice.actions;

export const store = configureStore({
  reducer: {
    ui: uiSlice.reducer,
    auth: authSlice.reducer,
    cart: cartSlice.reducer,
  },
});
