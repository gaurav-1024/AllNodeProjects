
const {teacher_login,student_login}=require("../models/login_model")

let sub,studentdata,teacherdata;
let TeacherPage=async (request,response)=>{
    let {username,password}=request.body
    try{
        teacherdata= await teacher_login.findOne({username,password})

        if(teacherdata){
        sub=teacherdata.subject

        //i have modified the object marks will contain specific subject marks only like that 
        studentdata= await student_login.aggregate([
            {
                $project:{
                    name:1,
                    marks:`$marks.${sub}`,
                    _id:0
                }
            }
        ])
        // console.log(studentdata)
            let error=""
            response.render('teacherspage',{teacherdata,studentdata,error})
        }
        else{
            response.render("homepage",{error:"<script>alert('wrong username or password')</script>"})
        }
        

    }
    catch(err){
        response.send("some error occoured plz try again"+err)
    }
}

let update_marks=async (request,response)=>{
    let subject=request.params.sub
    let {marks}=request.body;
    let students= await student_login.find()
    
    for(let i in marks){
        if(marks[i]!=""){
        await student_login.updateOne({name:students[i].name},{$set:{[`marks.${subject}`]:marks[i]}})
        }
    }
    let error="<script>alert('saved sucessfully')</script>"
    response.render("teacherspage",{teacherdata,studentdata,error})
    // response.send("ho gya")
}

let get_marks=async (request,response)=>{
    studentdata= await student_login.aggregate([
        {
            $project:{
                name:1,
                marks:`$marks.${sub}`,
                _id:0
            }
        }
    ])
    response.json(studentdata)
}
module.exports={
    TeacherPage,
    update_marks,
    get_marks,

}