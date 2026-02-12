export const checkUser=async(req,res,next)=>{
    //get user id
    let uid=req.body.user ||req.params.userId
    //verify author
    let user=UserModel.findById(user)
    if(!user||user.role==="USER"){
       return res.status(401).json({message:"Invalid user"})
    }
}