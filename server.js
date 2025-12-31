import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import reviewRoute from "./routes/reviewRoute.js";
import movieRoute from "./routes/movieRoute.js";
import ratingRoute from "./routes/ratingRoute.js";
import userRoute from "./routes/userRoute.js";
import cors from "cors";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/reviews", reviewRoute);
app.use("/api/movie", movieRoute);
app.use("/api/rating", ratingRoute);
app.use("/api/user", userRoute);

app.get("/", (req, res) => {
  res.send("Backend is running successfully!");
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
