import mongoose from "mongoose";
const movieSchema= new mongoose.Schema(
   
   {
    title:{
            type:String,
            required:[true,"please enter movie title"],
            trim:true,
        },
        description:{
            type:String,
            required:[true,"please enter a description"],
            trim:true,
        },
        releaseDate:{
            type:String,
            required:[true,"add release date"],
    },
    director:{
        type:String,
        required:[true,"add director name"],
    },
    cast:[
       {
        name:{type:String,required:true},
        role:{type:String},
    },
    ],
    duration:{
        type:Number,
        required:[true,"addd duration"],
    },
    rating:{
        type:Number,
        default:0,
        min:0,
        max:10,
    },
},
   
   
   
   
    { timestamps: true }
);

const Movie = mongoose.model("Movie", movieSchema);
export default Movie;