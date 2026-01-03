import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme: localStorage.getItem("theme")
    ? JSON.parse(localStorage.getItem("theme"))
    : "forest",
};

export const themeSelectorSlice = createSlice({
  name: "themeSelector",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem("theme", JSON.stringify(state.theme));
    },
  },
});

export const { setTheme } = themeSelectorSlice.actions;

export default themeSelectorSlice.reducer;
