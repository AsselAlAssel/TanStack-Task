import { configureStore, createSlice } from "@reduxjs/toolkit";

// A tiny UI slice so the store is not empty. Add your own slices next to it.
const uiSlice = createSlice({
  name: "ui",
  initialState: { cartOpen: false },
  reducers: {
    toggleCart(state) {
      state.cartOpen = !state.cartOpen;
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
});

export const { toggleCart } = uiSlice.actions;
export const { addToCart, removeFromCart } = cartSlice.actions;

export const store = configureStore({
  reducer: {
    ui: uiSlice.reducer,
    cart: cartSlice.reducer,
  },
});
