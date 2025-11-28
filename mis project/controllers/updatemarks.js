
const {student_login,teacher_login}=require("../model/connection")

async function updatemarkspage(req,res){
    let {marks}=req.body
    let t_data=await teacher_login.findById(req.session.t_userid)
    let s_data=await student_login.find();
    console.log(t_data.subject)
    console.log(s_data[0]._id)
    for (let i in marks){
        if(marks[i]!=""){
        await student_login.updateOne({_id:s_data[i]._id},{$set:{[`marks.${t_data.subject}`]:marks[i]}})
        }
        req.session.marksupdate="Updated Successfully"

    }

    // s_data.forEach((student)=>{
    // })
    res.redirect("/teacherDashbord")
}

module.exports={
    updatemarkspage,
}