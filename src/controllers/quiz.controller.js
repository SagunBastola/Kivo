import { Quiz } from "../models/quiz.model";
import { async_handler } from "../utils/async_handler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";


const getQuestions=async_handler(async (req,res)=>
{
    const {category , difficulty , page=1, limit=10}=req.query;
    const filter={};
    if(category?.trim())
    {
        filter.category=category;
    }
    if(difficulty?.trim())
    {
        filter.difficulty=difficulty;
    }
    const questions=await Quiz.find(filter).skip((page-1)*limit).limit(Number(limit));

    res.status(200).json(new ApiResponse(200,questions,"Questions Obtained sucessfully"));
    


})