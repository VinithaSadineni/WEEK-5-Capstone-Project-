import{Schema,model} from 'mongoose'
//create user comment schema
const userCommentSchema=new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:'user'
    },
    comment:{
        type:String
    }
})
//create article schema
const articleSchema=new Schema({
    author:{
        type:Schema.Types.ObjectId,
        ref:'user',
        requried:[true,"author id requried"]
    },
    title:{
        type:String,
        requried:[true,"author id requried"]
    },
    category:{
        type:String,
        requried:[true,"category is requried"]
    },
    content:{
        type:String,
        requried:[true,"content is requried"]
    },
    comments:[userCommentSchema],
    isArticleActive:{
        type:Boolean,
        default:true
    }
},{
    timestamps:true,
    strict:"throw",
    versionKey:false
},
)

//create model
export const ArticleModel=model("article",articleSchema)