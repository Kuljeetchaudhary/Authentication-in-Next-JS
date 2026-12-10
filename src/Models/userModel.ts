import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true,"Username is required in user schema"],
        trim: true,
    
    },
    email: {
        type: String,
        required: [true,"Enail is required in user schema"],
        trim: true,
        unique:true
    },
    password: {
        type: String,
        required:[true,"Password is required in user schema"]
    },
    isverified: {
        type:Boolean,
        default:false
    },
    isadmin: {
        type: Boolean,
        default:false
    },
    forgotPasswordToken: String,
    forgotPasswordTokenExpiry: Date,
    verifyToken: String,
    verifyTokenExpiry:Date
    
},{timestamps:true} ) 



const userModel = mongoose.models.user ||  mongoose.model("user", userSchema)
export default userModel