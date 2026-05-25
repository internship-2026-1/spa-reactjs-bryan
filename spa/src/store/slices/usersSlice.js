import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../../services";

const initialState = {
  users: [],
  loading: false,
  error: null,
};

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const res = await apiService.get("/user/api/v1/users/");
  return res.data;
});

/** Slice para usuarios del admin. */
const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.users.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.loading = false; state.users = action.payload; })
      .addCase(fetchUsers.rejected, (state, action) => { state.loading = false; state.error = action.error.message; });
  },
});

export const selectUsers = (state) => state.users.users;
export const selectUsersLoading = (state) => state.users.loading;
export default usersSlice.reducer;
