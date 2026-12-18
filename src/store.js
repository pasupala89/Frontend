import { configureStore, createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    menuOpen: false,
    contactSubmitted: false,
  },
  reducers: {
    toggleMenu(state) {
      state.menuOpen = !state.menuOpen;
    },
    closeMenu(state) {
      state.menuOpen = false;
    },
    submitContact(state) {
      state.contactSubmitted = true;
    },
    resetContact(state) {
      state.contactSubmitted = false;
    },
  },
});

export const { toggleMenu, closeMenu, submitContact, resetContact } =
  uiSlice.actions;

export const store = configureStore({
  reducer: {
    ui: uiSlice.reducer,
  },
});
