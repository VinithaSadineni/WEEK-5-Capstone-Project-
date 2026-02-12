import exp from 'express'
import { authenticate, register } from '../Services/AuthService.js'
import { UserModel } from '../models/UserModel.js'
import { ArticleModel } from '../models/ArticleModel.js'
import { checkAuthor } from '../Middlewares/checkAuthor.js'
import {verifyToken} from '../middlewares/verifyToken.js'
export const authorRoute = exp.Router()

//register author(public)
authorRoute.post('/users',async(req,res)=>{
    //get user obj from req
    let userObj=req.body
    //call register
    const newUserObj=await register({...userObj,role:"AUTHOR"})
    //send res
    res.status(201).json({message:"author created",payload:newUserObj})
})
//create article(protected route)
authorRoute.post('/articles',verifyToken,checkAuthor,async(req,res)=>{
    //get article from req
    let article=req.body
    //check for the author
    let author=await UserModel.findById(article.author)
    if(!author|| author.role==="AUTHOR"){
        return res.status(401).json({message:"Invalid author"})
    }
    //create article document
    const  newArticleDoc=new ArticleModel(article)
    //save
    let createdArticleDoc=await newArticleDoc.save()
    //send res
    res.status(201).json({message:"article created",payload:"createdArticledoc"})
})
//read articles of author
authorRoute.get("/articles/:authorId",verifyToken,checkAuthor,async(req,res)=>{
    //get author id
    let aId=req.params.authorId
    //check the auhtor
    //let author=await UserModel.findById(article.author)
    //if(!author||author.role==="AUTHOR"){
       // return res.status(401).json({message:"Invalid author"})
   // }
    //read articles bybthis author
    let articles=await ArticleModel.find({author:aId,isArticleActive:true})
    //send res
    res.status(200).json({message:"articles",payload:articles})
})
//edit article
authorRoute.put("/articles",checkAuthor,async(req,res)=>{
    //get modified article from req
    let {articleId,title,category,content}=req.body
    //find article
    let articleOfDb=await ArticleModel.findOne({_id:articleId,author:author})
    if(!articleOfDb){
        return res.status(401).json({message:"Article not found"})
    }
    //update the article
    let updatedArticle=await ArticleModel.findByIdAndUpdate(articleId,
    {
        $set:{title,category,content},
    },
    { new:true }
)
    //send res(updated article)
    res.status(200).json({message:"article updated",payload:updatedArticle})
})
//delete (soft delete) article
authorRoute.put("/articles/delete", verifyToken, checkAuthor, async (req, res) => {
    //get articleId
    let { articleId } = req.body
    //check article belongs to this author
    let articleOfDb = await ArticleModel.findOne({
        _id: articleId,
        author: req.user.userId
    })
    if (!articleOfDb) {
        return res.status(401).json({ message: "Article not found" })
    }
    //soft delete (set isArticleActive false)
    let deletedArticle = await ArticleModel.findByIdAndUpdate(
        articleId,
        { $set: { isArticleActive: false } },
        { new: true }
    )
    res.status(200).json({
        message: "article deleted",
        payload: deletedArticle
    })
})
