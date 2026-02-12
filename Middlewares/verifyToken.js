import jwt from "jsonwebtoken"
import {config} from "dotenv"
config()
export const verifyToken=async(req,res,next)=>{
    //read token from req
    let token=req.cookies.token
    console.log("token:",token)
    if(!token){
        return res.status(400).json({message:"Unauthorized req.plz login"})
    }
    //verify  the validity of the token
    let decodedToken=jwt.verify(signedToken,process.env.JWT_SECRET )
    //forward req to next middleware/route
    next()
}