
const {student_login,teacher_login,admin_login}=require("../model/connection")


 async function studentLogin(req,res){
    // res.send(req.body)
    let {username,password}=req.body
    let student_data= await student_login.findOne({username,password})
    if(student_data){
        req.session.s_userid=student_data._id
        // req.session.role=student_data._id
        res.redirect("/studentDashbord")
    }
    else{
        req.session.error="Invalid username or password"
        res.redirect("/")
    }
}

async function teacherLogin(req,res){
    let {username,password}=req.body
    let teacher_data=await teacher_login.findOne({username,password})
    if(teacher_data){
        req.session.t_userid=teacher_data._id;
        res.redirect("/teacherDashbord")
    }
    else{
        req.session.error="Invalid username or password"
        res.redirect("/")
    }
}
async function adminLogin(req,res){
    let {username,password}=req.body
    let admin_data=await admin_login.findOne({username,password})
    if(admin_data){
        req.session.a_userid=admin_data._id;
        res.redirect("/adminDashbord")
    }
    else{
        req.session.error="Invalid username or password"
        res.redirect("/")
    }
}

module.exports={
    studentLogin,
    teacherLogin,
    adminLogin,
}