import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: JSON.parse(localStorage.getItem("clients")) || [],
};

const clientSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {
    addClient: (state, action) => {
      state.list.push(action.payload);
      localStorage.setItem("clients", JSON.stringify(state.list));
    },
    removeClient: (state, action) => {
      state.list = state.list.filter(c => c.id !== action.payload);
      localStorage.setItem("clients", JSON.stringify(state.list));
    },
  },
});

export const { addClient, removeClient } = clientSlice.actions;
export default clientSlice.reducer;
