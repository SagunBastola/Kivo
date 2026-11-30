import { Quiz } from "../models/quiz.model";
import { async_handler } from "../utils/async_handler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";


const listQuizzes=async_handler(async (req,res)=>
{

    try {
        const {category , difficulty , page=1, limit=10}=req.query;
        const filter={};
        if(category?.trim())
        {
            filter.category=category?.trim();
        }
        if(difficulty?.trim())
        {
            filter.difficulty=difficulty?.trim();
        }
        const quizzes=await Quiz.find(filter).skip((page-1)*limit).limit(Number(limit)).select("-rounds");
    
        if(!quizzes)
        {
            throw new ApiError(411,"No quiz of the required category and difficulty found");
        }
        res.status(200).json(new ApiResponse(200,quizzes,"Quizzes Obtained sucessfully"));
    } catch (error) {
        throw new ApiError(501,error.message,"Not able to fetch Quizes");
    }
})

const listQuizzesRounds=async_handler(async(req,res)=>
{
    try {
        const quizId=req.params.quizId;
        const quiz=await Quiz.findById(quizId).select("-rounds.questions");
        if(!quiz)
        {
            throw new ApiError(412,"Invalid Quiz ID");
        }
        res.status(200).json(new ApiResponse(200,quiz,"Rounds Obtained sucessfully"));
    } catch (error) {
        
    }
    
})
