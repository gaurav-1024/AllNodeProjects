const {student_model}=require("../models/models")

let studentpage=async (req,res)=>{
    let{username,password}=req.body
    let data= await student_model.findOne({username,password})
    // console.log(data)
    if(data){
        // res.send("you are logged in vro")
        res.render("studentpage",{data})
    }
    else{
        req.session.error="invalid username"
        res.redirect("/")
    }
    // res.send(`${username}`)
}

module.exports={
    studentpage,
}