import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../../services";

export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (_, { rejectWithValue }) => {
    try {
      return await apiService.get("/core/api/v1/orders/");
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  orders: [],
  loading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload;
      const order = state.orders.find((o) => o.id === id);
      if (order) order.status = status;
    },
    createOrder: (state, action) => {
      const nextId = state.orders.length + 1;
      state.orders.unshift({
        id: `ORD-${String(nextId).padStart(3, "0")}`,
        status: "Pendiente",
        ...action.payload,
      });
    },
    confirmOrder: (state, action) => {
      const order = state.orders.find((o) => o.id === action.payload);
      if (order) order.status = "Confirmado";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload.map((o) => ({
          id: o.id,
          customer: o.customer_id,
          date: o.created_at?.split("T")[0] ?? "",
          items: o.items?.length ?? 0,
          total: parseFloat(o.total_price) || 0,
          status: o.status,
        }));
      })
      .addCase(fetchOrders.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export const { updateOrderStatus, createOrder, confirmOrder } = ordersSlice.actions;
export const selectAllOrders = (state) => state.orders.orders;
export const selectNextOrderId = (state) => state.orders.orders.length + 1;
export default ordersSlice.reducer;
