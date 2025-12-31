import Movie from '../models/movieModel.js';

// Add new movie
export const addMovie = async (req, res) => {
  try {
    const { title, description, releaseDate, director, cast,  poster, duration, rating } = req.body;

    if (!title || !description || !releaseDate || !director || !duration || !poster) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    const newMovie = new Movie({
      title,
      description,
      releaseDate,
      director,
       poster,
      cast,
      duration,
      rating
    });

    await newMovie.save();

    res.status(201).json({
      message: "Movie added successfully",
      movie: newMovie,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update existing movie
export const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, releaseDate, director, cast, duration, rating, poster } = req.body;

    const updatedMovie = await Movie.findByIdAndUpdate(
      id,
      {
        ...(title && { title }),
        ...(description && { description }),
        ...(releaseDate && { releaseDate }),
        ...(director && { director }),
        ...(cast && { cast }),
        ...(poster && {poster}),
        ...(duration && { duration }),
        ...(rating && { rating })
      },
      { new: true, runValidators: true }
    );

    if (!updatedMovie) return res.status(404).json({ message: "Movie not found" });

    res.status(200).json({ message: "Movie updated successfully", movie: updatedMovie });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete movie
export const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedMovie = await Movie.findByIdAndDelete(id);

    if (!deletedMovie) return res.status(404).json({ message: 'Movie not found' });

    res.status(200).json({ message: 'Movie deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get movie by ID
export const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);

    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    res.status(200).json({ movie });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all movies
export const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.status(200).json({ message: "Movies fetched successfully", movies });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// Search movies by title
export const searchMovies = async (req, res) => {
  try {
    const { query } = req.query; // /movie/search?query=...
    if (!query) return res.status(400).json({ message: "Query is required" });

    const movies = await Movie.find({
      title: { $regex: query, $options: "i" } // case-insensitive
    });

    res.status(200).json({ movies });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
