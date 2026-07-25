import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
    {
    name:{
        type:String,
        required:[true, "usernaname is required"],
    },
    email:{
        type:String,
        required:[true, "email is required"],
        unique:true
    },
    password:{
        type:String,
        required:true,
        minlength:[8, "password lenghth should be atleast 8 "],
    },
},
{
    timestamps:true,
}
);


const User = mongoose.model("User", userSchema);

export default User;