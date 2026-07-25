
import User from "../model/usermodel.js";

export const getAllUsers = async (req, res) =>{

    const result = await User.find();
    res.json(result);
};
export const addUser=async (req,res)=>{
    console.log(req.body);
    const {name, email, password}=req.body;
    let newobj={
        name,
        email,
        password,
    };
    const result=new userInfo(newobj);
    result.save();
    res.json(result);
};