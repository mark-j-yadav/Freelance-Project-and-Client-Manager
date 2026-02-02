import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: JSON.parse(localStorage.getItem("payments")) || [],
};

const paymentSlice = createSlice({
  name: "payments",
  initialState,
  reducers: {
    addPayment: (state, action) => {
      state.list.push(action.payload);
      localStorage.setItem("payments", JSON.stringify(state.list));
    },
    togglePaymentStatus: (state, action) => {
      const payment = state.list.find(p => p.id === action.payload);
      if (payment) {
        payment.status =
          payment.status === "paid" ? "pending" : "paid";
        localStorage.setItem("payments", JSON.stringify(state.list));
      }
    },
    removePayment: (state, action) => {
      state.list = state.list.filter(p => p.id !== action.payload);
      localStorage.setItem("payments", JSON.stringify(state.list));
    },
    replaceAll: (state, action) => {
      state.list = action.payload;
    },
  },
});

export const {
  addPayment,
  togglePaymentStatus,
  removePayment,
  replaceAll,
} = paymentSlice.actions;

export default paymentSlice.reducer;
