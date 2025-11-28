const {teacher_login,student_login}=require("../model/connection")

async function teacherpage(req,res){
    if(req.session.t_userid){
        let data= await teacher_login.findById(req.session.t_userid);
        // console.log(data);
        let stud_data= await student_login.find();
        // console.log(stud_data);
        let m_update=req.session.marksupdate || null
        req.session.marksupdate=null;
        res.render("teacher_ejs",{data,stud_data,m_update});
    }
    else{
        res.redirect("/")
    }
} 

module.exports={
    teacherpage,
}