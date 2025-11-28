const {student_login}=require("../model/connection")

async function studentpage(req,res){
    if(req.session.s_userid){
        // res.send("hello")
        let data=await student_login.findById(req.session.s_userid)
        res.render("student_ejs",{data})
    }
    else{
        res.redirect("/")
    }
    // console.log(req.session.s_userid)
    // res.send("hello bhai ")
} 

module.exports={
    studentpage,
}