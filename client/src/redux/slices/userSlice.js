import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../api/axiosConfig";
import { toast } from "react-toastify";

// --- Async Actions ---
export const registerUser = createAsyncThunk(
  "auth/register",
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post("/auth/register", formData);
      toast.success("Registered Successfully!");
      return data;
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration Failed");
      return rejectWithValue(err.response?.data);
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post("/auth/login", formData);
      toast.success("Login Successful!");
      return data;
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
      return rejectWithValue(err.response?.data);
    }
  }
);

export const getProfile = createAsyncThunk(
  "users/me",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("/users/me");
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

export const logoutUser = createAsyncThunk("user/logout", async () => {
  await axios.post("/auth/logout");
  localStorage.removeItem("token");
  toast.info("Logged out!");
});

// --- Slice ---
const userSlice = createSlice({
  name: "user",
  initialState: {
    userInfo: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload.user;
      })
      .addCase(registerUser.rejected, (state) => {
        state.loading = false;
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        localStorage.setItem("token", action.payload.token);
        state.userInfo = action.payload.user;
      })
      .addCase(loginUser.rejected, (state) => {
        state.loading = false;
      })
      // Profile
      .addCase(getProfile.fulfilled, (state, action) => {
        state.userInfo = action.payload.user;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.userInfo = null;
        localStorage.removeItem("token");
      });
  },
});

export default userSlice.reducer;
