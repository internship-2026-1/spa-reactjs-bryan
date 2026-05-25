import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  step: 1,
  shipping: {
    fullName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    method: "standard",
  },
  payment: {
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  },
  pendingOrderId: null,
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    nextStep: (state) => { state.step = Math.min(state.step + 1, 2); },
    prevStep: (state) => { state.step = Math.max(state.step - 1, 1); },
    updateShipping: (state, action) => {
      state.shipping = { ...state.shipping, ...action.payload };
    },
    updatePayment: (state, action) => {
      state.payment = { ...state.payment, ...action.payload };
    },
    setPendingOrderId: (state, action) => {
      state.pendingOrderId = action.payload;
    },
    resetCheckout: () => initialState,
  },
});

export const { nextStep, prevStep, updateShipping, updatePayment, setPendingOrderId, resetCheckout } = checkoutSlice.actions;
export const selectStep = (state) => state.checkout.step;
export const selectShipping = (state) => state.checkout.shipping;
export const selectPayment = (state) => state.checkout.payment;
export const selectPendingOrderId = (state) => state.checkout.pendingOrderId;
export default checkoutSlice.reducer;
