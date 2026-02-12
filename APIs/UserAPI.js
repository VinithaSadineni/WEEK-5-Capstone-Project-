import exp from 'express'
import{register,authenticate} from '../Services/AuthService.js'
import { checkUser } from '../Middlewares/checkUser.js'
import { ArticleModel } from '../models/ArticleModel.js'
export const userRoute = exp.Router()

//register user
userRoute.post('/users',async(req,res)=>{
    //get user obj from req
    let userObj=req.body
    //call register
    const newUserObj=await register({...userObj,role:"USER"})
    //send res
    res.status(201).json({message:"user created",payload:newUserObj})
})
//read all articles(protected route)
userRoute.get("/articles",verifyToken,checkUser,async(req,res)=>{
    //we should verify the role of the user
    let uId=req.params.userId
    //get all the articles
    let articles=await ArticleModel.find({userId:uId})
    //send res
    res.status(200).json({message:"articles by all the authors",payload:articles})
})

//add comment an article(protected route)
userRoute.post("/articles",async(req,res)=>{
    //we should verify the role of the user
    //get all the articles
    //adding comment to the particular article
    //save comment
    //send res
})