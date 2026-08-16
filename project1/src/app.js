const express = require("express");
const multer = require("multer")
const uploadFile = require("./services/storage.services");
const postModel = require("./models/postModel")
const app = express();
const cors = require("cors")
app.use(cors());//middleware for accessing data from frontend to  backend  
app.use(express.json());//middleware to get data of restapi
//multer gives the aceess to image in imagekit storage
const upload = multer({Storage:multer.memoryStorage()})
//upload.single.("images ") is a multer middleware like app.use(express.json())
app.post("/create-post",upload.single("images"),async (req,res)=>{
  //req.file.buffer gives us url of image 
    const result = await uploadFile(req.file.buffer)
console.log(req.body)
   const post =await postModel.create({
    image:result.url,
    caption: req.body.caption
   })
   console.log(result.url);

   return res.status(201).json({
    message : "posted successfully",
    post
   })
})
app.get("/posts",async(req,res)=>{
    const posts = await postModel.find()
    res.status(200).json({
        message : 'Posts fetched successfully',
        posts
    })
})
app.delete("/posts/:id",async(req,res)=>{
    const posts = await postModel.findOneAndDelete()
    res.status(203).json({
        message:"post deleted successfully",
        posts
    })
})
module.exports = app;