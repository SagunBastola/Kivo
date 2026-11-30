import mongoose, { Schema } from "mongoose";
const quizSchema = new Schema(
  {
    quizName:
    {
        type:String,
        unique:true,
        required:true
    },
    category:
    {
        type:String,
        required:true,
        enum:['Science','Literature','Sports','History','Geography','Others'],
        default:'Others'
    },
    difficulty:{
        type: String,
        required:true,
        enum:['Easy','Medium','Hard'],
        default:'Medium'
    },
    questions:{
        type:Number,
        required:true
    }
  },
  {
    timestamps: true,
  },
);

export const Quiz=mongoose.Model('Quiz',quizSchema);
