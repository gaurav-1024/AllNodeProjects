const mongoose =require("mongoose")


// mongodb://localhost:27017/
mongoose.connect("mongodb://localhost:27017/AiTalentDatabase")
.then(()=>{
    console.log("connection sucess")
})
.catch(()=>{
    console.log("some error occured")
})

let user_registration_schema=mongoose.Schema({
    name:String,
    age:String,
    height:String,
    weight:String,
    address:String,
    pin_code:String,
    email:String,
    password:String,
})

let user_video_upload_schema=mongoose.Schema({
    email:String,
    test_videos:[String],
    challenges:{
        type:Map,
        of:String
    }
})

let user_registration_model=mongoose.model("UserLoginData",user_registration_schema);
let user_upload_model=mongoose.model("Uploaded_videos",user_video_upload_schema)

module.exports={
    user_registration_model,
    user_upload_model,
}