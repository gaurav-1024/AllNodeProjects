
const {others_option,student_login}=require("../model/connection")

async function notifications(req,res){
    if(req.session.s_userid){
    await student_login.updateOne({_id:req.session.s_userid},{$set:{notification:0}})
    let notifi=await others_option.find();
    res.json({n:notifi[0].notification}) 
    }
    else{
        res.redirect("/")
    }
}

module.exports={
    notifications,
}