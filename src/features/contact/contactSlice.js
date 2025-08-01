import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  success: false,
  error: false,
};

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    sendMessageSuccess: (state) => {
      state.success = true;
      state.error = false;
    },
    sendMessageError: (state) => {
      state.success = false;
      state.error = true;
    },
    resetStatus: (state) => {
      state.success = false;
      state.error = false;
    },
  },
});

export const { sendMessageSuccess, sendMessageError, resetStatus } =
  contactSlice.actions;

export default contactSlice.reducer;
