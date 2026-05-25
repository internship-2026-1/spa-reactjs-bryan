import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeCategory: "Todos",
};

/** Slice para el estado de la página Home (categoría activa). */
const homeSlice = createSlice({
  name: "home",
  initialState,
  reducers: {
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload;
    },
  },
});

export const { setActiveCategory } = homeSlice.actions;

export const selectActiveCategory = (state) => state.home.activeCategory;

export default homeSlice.reducer;
