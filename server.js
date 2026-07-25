//SA5GSg25w8GNm08U
//dharanivlr11_db_user
import express from "express";
import mongoose from "mongoose";
import router from "./routes/controller/userroutes.js";

const app = express();

app.use(router);

// qITo21gCdz1nfUo2
// sandhiyasomu2005_db_user

mongoose.connect("mongodb+srv://dharanivlr11_db_user:qWicoMNBhkNIgaLj@cluster0.fjdsrz3.mongodb.net/?appName=Cluster0")
.then(()=>{
    console.log("MongoDB connected successfully"); 
}).catch((err)=>{
    console.log("MongoDB connection failed", err);
})




app.listen(3000, ()=>{
    console.log("Server is up and running at port 3000 and depoly on render");
    
})