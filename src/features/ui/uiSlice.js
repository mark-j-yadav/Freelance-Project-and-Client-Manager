import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme: "light",          // light | dark
  isSidebarOpen: false,    // mobile menu
  isLoading: false,        // global loader
  toast: {
    show: false,
    message: "",
    type: "success",      // success | error | info
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },

    openSidebar: (state) => {
      state.isSidebarOpen = true;
    },

    closeSidebar: (state) => {
      state.isSidebarOpen = false;
    },

    showLoader: (state) => {
      state.isLoading = true;
    },

    hideLoader: (state) => {
      state.isLoading = false;
    },

    showToast: (state, action) => {
      state.toast = {
        show: true,
        message: action.payload.message,
        type: action.payload.type || "success",
      };
    },

    hideToast: (state) => {
      state.toast.show = false;
    },
  },
});

export const {
  toggleTheme,
  openSidebar,
  closeSidebar,
  showLoader,
  hideLoader,
  showToast,
  hideToast,
} = uiSlice.actions;

export default uiSlice.reducer;
