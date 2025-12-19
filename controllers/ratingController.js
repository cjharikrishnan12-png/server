import Rating from '../models/ratingModel.js'; 
import Movie from '../models/movieModel.js';   

export const addRating = async (req, res) => {
  try {
    const { movieId, userId, value } = req.body;

   
    if (!movieId || !userId || value === undefined) {
      return res.status(400).json({ message: 'Movie ID, User ID, and rating value are required' });
    }

    
    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }


    const newRating = new Rating({
      movieId,
      userId,
      value,
    });

    await newRating.save();

    res.status(201).json({
      message: 'Rating added successfully',
      rating: newRating,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};



export const updateRating = async (req, res) => {
  try {
    const { id } = req.params; 
    const { value } = req.body;

    if (value === undefined) {
      return res.status(400).json({ message: 'Rating value is required' });
    }

  
    const updatedRating = await Rating.findByIdAndUpdate(
      id,
      { value },
      { new: true } 
    );

    if (!updatedRating) {
      return res.status(404).json({ message: 'Rating not found' });
    }

    res.status(200).json({
      message: 'Rating updated successfully',
      rating: updatedRating,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
   
 
export const deleteRating = async (req, res) => {
  try {
    const { id } = req.params; 

    const deletedRating = await Rating.findByIdAndDelete(id);

    if (!deletedRating) {
      return res.status(404).json({ message: 'Rating not found' });
    }

    res.status(200).json({ message: 'Rating deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
 



export const getAllRatings = async (req, res) => {
  try {
    const ratings = await Rating.find()
      .populate("movieId", "title")
      .populate("userId", "name email");

    res.status(200).json({ ratings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
