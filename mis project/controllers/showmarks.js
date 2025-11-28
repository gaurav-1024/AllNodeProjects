
const {student_login,teacher_login}=require("../model/connection")

async function showmarks(req,res){
    let t_data=await teacher_login.findById(req.session.t_userid)
    let subject=t_data.subject
    let s_data=await student_login.aggregate([{$project:{_id:0,name:1,marks:`$marks.${subject}`}}])
    
    res.json(s_data)
}

module.exports={
    showmarks,
}