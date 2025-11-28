const jwt =require("jsonwebtoken")
const secret="My Secret Key"
const{user_registration_model,user_upload_model}=require("../Model/connection")

async function UserLogin(req,res) {
    let {email,password}=req.body
    console.log(email)
    console.log(password)
    let data=await user_registration_model.findOne({email:email,password:password})
    if(data){
    let token= jwt.sign({id:data._id,email:data.email},secret)
    console.log(data)
    console.log(data._id)
    console.log(token)

    let video_data=await user_upload_model.findOne({email:email})
    // console.log(video_data)
    let video_count;
    let challenge_count;
    if(video_data){
        video_count=video_data.test_videos?video_data.test_videos.length:0
        challenge_count=video_data.challenges?video_data.challenges.size:0
    }
    else{
        video_count=0;
        challenge_count=0;
    }
    console.log(video_count)
    console.log(challenge_count)
    res.json({status:"Ok",token:token,video_count:video_count,challenge_count:challenge_count,name:data.name})
    }
    else{
        res.json({status:"Invalid"})
    }
}

module.exports={
    UserLogin,
}