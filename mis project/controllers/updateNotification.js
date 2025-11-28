
const {others_option,student_login}=require("../model/connection")

async function updateNotification(req,res){
    let {incoming_notification}=req.body
    await others_option.updateOne({},{$push:{notification:incoming_notification}})
    let stud_data=await student_login.find()
    stud_data.forEach(async (elem)=>{
        let count=elem.notification+1
        await student_login.updateOne({_id:elem._id},{$set:{notification:count}})
    })

    res.redirect("/adminDashbord")

}

module.exports={
    updateNotification,
}