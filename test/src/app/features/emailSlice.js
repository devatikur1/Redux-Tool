import { createSlice } from "@reduxjs/toolkit";

export const emailSlice = createSlice({
  name: "email",
  initialState: {
    value: "",
  },
  reducers: {
    changeEmailValue: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { changeEmailValue } = emailSlice.actions;
export default emailSlice.reducer;
