import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../../services";

/** Trae los catálogos del backend (GET /core/api/v1/inventory/catalogs/). */
export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      return await apiService.get("/core/api/v1/inventory/catalogs/");
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

/** Crea un nuevo catálogo en el backend (POST /core/api/v1/inventory/catalogs/). */
export const createCategory = createAsyncThunk(
  "categories/createCategory",
  async (data, { rejectWithValue }) => {
    try {
      return await apiService.post("/core/api/v1/inventory/catalogs/", data);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  categories: [],
  loading: false,
  error: null,
};

/** Slice para catálogos/categorías. */
const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.categories.push(action.payload);
      });
  },
});

export const selectCategories = (state) => state.categories.categories;
export const selectCategoriesLoading = (state) => state.categories.loading;
export const selectCategoriesError = (state) => state.categories.error;
export default categoriesSlice.reducer;
