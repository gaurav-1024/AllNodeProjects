const {others_option}=require("../model/connection")

async function adminoptions(req,res){
    if(req.session.s_userid){
    if(req.params.option=="result"){
        let result=await others_option.find()
        // console.log(result[0].timetable)
        res.json({result:result[0].result})
    }
}
}

module.exports={
    adminoptions,
}