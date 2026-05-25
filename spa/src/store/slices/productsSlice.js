import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../../services";

const STATUS_LABELS = {
  active: "Activo",
  inactive: "Inactivo",
  out_of_stock: "Agotado",
  discontinued: "Descontinuado",
};

/** Normaliza un producto del backend al formato que usa la tabla. */
const normalizeProduct = (p) => ({
  id: p.id,
  name: p.name,
  sku: p.sku ?? "",
  category: p.catalog ?? "Sin catálogo",
  catalogId: p.catalog_id ?? null,
  price: parseFloat(p.price) || 0,
  stock: p.stock,
  status: p.status ?? "active",
  statusLabel: STATUS_LABELS[p.status] ?? p.status,
  image: p.image ?? "",
  description: p.description ?? "",
});

/** Actualiza catálogo, estado, precio y stock de un producto (PUT /core/api/v1/inventory/products/{id}/). */
export const updateProductApi = createAsyncThunk(
  "products/updateProductApi",
  async ({ id, ...data }, { rejectWithValue }) => {
    try {
      return await apiService.put(`/core/api/v1/inventory/products/${id}/`, data);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

/** Trae los productos reales del backend (GET /core/api/v1/inventory/products/). */
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const data = await apiService.get("/core/api/v1/inventory/products/");
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  products: [],
  loading: false,
  error: null,
};

/** Slice para productos del admin. */
const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    updateProduct: (state, action) => {
      const idx = state.products.findIndex((p) => p.id === action.payload.id);
      if (idx !== -1) {
        state.products[idx] = { ...state.products[idx], ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.map(normalizeProduct);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateProductApi.fulfilled, (state, action) => {
        const updated = normalizeProduct(action.payload);
        const idx = state.products.findIndex((p) => p.id === updated.id);
        if (idx !== -1) state.products[idx] = updated;
      });
  },
});

export const { updateProduct } = productsSlice.actions;
export const selectProducts = (state) => state.products.products;
export const selectProductsLoading = (state) => state.products.loading;
export const selectProductsError = (state) => state.products.error;
export default productsSlice.reducer;
