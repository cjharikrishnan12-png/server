import express from "express";
import {
  addMovie,
  updateMovie,
  deleteMovie,
  getMovieById,
  getAllMovies
} from "../controllers/movieController.js";

import { protect } from "../middleware/auth.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();


router.get("/", getAllMovies);
router.get("/:id", getMovieById);


router.post("/", protect, adminOnly, addMovie);
router.put("/:id", protect, adminOnly, updateMovie);
router.delete("/:id", protect, adminOnly, deleteMovie);

export default router;
