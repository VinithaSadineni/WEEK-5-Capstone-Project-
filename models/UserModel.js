import {Schema,model} from'mongoose'

const userSchema=new Schema({
    firstName:{
        type:String,
        required:[true,"FIrst name is required"]
    },
    lastName:{
        type:String
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"emial is already existed"]
    },
    password:{
        type:String,
        required:[true,"password is required"]
    },
    profileImageUrl:{
        type:String,
    },
    role:{
        type:String,
        enum:["AUTHOR","USER","ADMIN"],
        requried:[true,"invalid role"]
    },
    isActive:{
        type:Boolean,
        default:true,
    }
},
    {
        timestamps:true,
        strict:"throw",
        versionKey:false

    }
)

//create model
export const UserModel=model("user",userSchema)