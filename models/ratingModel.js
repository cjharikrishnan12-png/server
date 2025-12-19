import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema(
  {
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Movie',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    value: {
      type: Number,
      required: true,
      min: 0,
      max: 5, 
    },
  },
  { timestamps: true } 
);

const Rating = mongoose.model('Rating', ratingSchema);

export default Rating;
