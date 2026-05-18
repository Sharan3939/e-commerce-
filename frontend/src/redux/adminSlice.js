import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  users: [],
  orders: [],
  stats: null,
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    setAdminProducts: (state, action) => {
      state.products = action.payload;
    },
    setAdminUsers: (state, action) => {
      state.users = action.payload;
    },
    setAdminOrders: (state, action) => {
      state.orders = action.payload;
    },
    setAdminStats: (state, action) => {
      state.stats = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setAdminProducts, setAdminUsers, setAdminOrders, setAdminStats, setLoading, setError } = adminSlice.actions;
export default adminSlice.reducer;
