const express=require('express');
const cors=require("cors")

const {userRouter}=require('./routes/UsersRouts');

const app=express();
app.use(express.json())
app.use(cors())

app.get("/",(req,res)=>{
    res.send("hello")
})
app.use('/user',userRouter);  //base url for user intrection





app.listen(2000,()=>{
    console.log("server started at port 2000");
});