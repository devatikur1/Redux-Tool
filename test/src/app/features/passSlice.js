import { createSlice } from "@reduxjs/toolkit";

export const passSlice = createSlice({
  name: "password",
  initialState: {
    value: "",
  },
  reducers: {
    changePassValue: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { changePassValue } = passSlice.actions;
export default passSlice.reducer;
