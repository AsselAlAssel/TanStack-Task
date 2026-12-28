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

export const { toggleCart } = uiSlice.actions;

export const store = configureStore({
  reducer: {
    ui: uiSlice.reducer,
  },
});
