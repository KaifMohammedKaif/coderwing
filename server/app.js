import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import productRoutes from "./routers/productRoute.js";
import userRoutes from "./routers/userRoute.js";
import cartRoutes from "./routers/cartRoute.js";

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
dotenv.config();

const connectDb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/coderwing");
    console.log("DB connected");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

connectDb();

app.get("/", (req, res) => {
  res.json({ msg: "hel" });
});

app.use("/api/cart", cartRoutes);
app.use("/api/auth", userRoutes);
app.use("/api/products", productRoutes);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ message: `yaha galti h ${err}` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
