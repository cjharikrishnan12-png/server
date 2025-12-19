import express from 'express';
import { 
  addRating, 
  updateRating, 
  deleteRating,
  getAllRatings
} from '../controllers/ratingController.js';

const router = express.Router();

// Add a new rating
router.post('/', addRating);

// Update a rating
router.put('/:id', updateRating);

// Delete a rating
router.delete('/:id', deleteRating);

// Get all ratings
router.get('/', getAllRatings); // Fixed from /:id

export default router;
