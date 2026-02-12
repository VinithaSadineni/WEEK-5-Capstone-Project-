import exp from 'express'
import { authenticate } from '../Services/AuthService.js'
export const commonRoute=exp.Router()

//login
commonRoute.post("/login",async(req,res)=>{
    //get user cred obj
        let userCred=req.body
        //call authenticate service
        let {token,user}=await authenticate(userCred)
        //save token as http only cookie
        res.cookie("token",token,{
            httpOnly:true,
            sameSite:"lax",
            secure:false,
        })
        //send res
        res.status(200).json({message:"login success",payload:user})
    })
//logout
commonRoute.get("/logout",async(req,res)=>{
    //clear the cookie named 'token'
    res.clearCookie('token',{
        httpOnly:true,//must match original set setting
        secure:false,//Must match original settings
        sameSite:'lax'//Must match original setting
    })
    res.status(200).json({message:"logged out succesfully"})
})

//password update(protected route)
commonRoute.put("/updatepassword",async(req,res)=>{
    //get the current password and new password
    let updatedPassword=req.body
    //check the current password is correct
    let user = req.user;
    let isPasswordCorrect = await bcrypt.compare(user.id, updatedPassword.currentPassword);
    if (!isPasswordCorrect) {
        return res.status(401).json({message:"Current password is incorrect"});
    }
    //replace current password with new password
    //send res
})