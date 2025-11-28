const {student_login,admin_login}=require("../model/connection")



async function adminpage(req,res){
    if(req.session.a_userid){
        let data=await admin_login.findById(req.session.a_userid)
        let stud_data=await student_login.find()
        
        let result=req.session.result   || null
        req.session.result=null;
        res.render("admin_ejs",{data,stud_data,result})
    }
    else{
        res.redirect("/")
    }
}

module.exports={
    adminpage,
}