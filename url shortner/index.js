const express=require("express")
const mongoose =require("mongoose")

const urlRoute=require("./routes/url")

let app=express();

app.use(express.json())
app.use("/url",urlRoute)


app.listen("2000",()=>{
    console.log("server is starting")
})

module.exports=app;