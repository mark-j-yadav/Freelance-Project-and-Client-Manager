import { configureStore } from "@reduxjs/toolkit";
import clientReducer from "../features/clients/clientSlice";
import projectReducer from "../features/projects/projectSlice";
import paymentReducer from "../features/payments/paymentSlice";
import uiReducer from "../features/ui/uiSlice";

export const store = configureStore({
  reducer: {
    clients: clientReducer,
    projects: projectReducer,
    payments: paymentReducer,
    ui: uiReducer,
  },
});
