const mongoose=require("mongoose")
mongoose.connect("mongodb://localhost:27017/urls")
.then(()=>console.log("connection sucess"))
.catch((err)=>{
    console.log("an error occoured",err)
})

const urls_schema=mongoose.Schema({
    shortid:String,
    redirect_url:String
})

module.exports={
    urls_schema,
}