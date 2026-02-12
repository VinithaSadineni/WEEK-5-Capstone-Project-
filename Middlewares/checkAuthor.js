export const checkAuthor=async(req,res,next)=>{
    //get author id
    let aid=req.body.author ||req.params.authorId
    //verify author
    let author=UserModel.findById(article.author)
    if(!author||author.role==="AUTHOR"){
       return res.status(401).json({message:"Invalid author"})
    }
    //if author found but role is different
  if(author.role!=='AUTHOR'){
    return res.status(403).json({ message: "User is not an Author" });
  }
  //if author blocked
  if(!author.isActive){
     return res.status(403).json({ message: "Author account is not active" });
  }
  //forward req to next
  next();
};
