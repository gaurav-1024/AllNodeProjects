const {student_login}=require("../models/login_model")

let StudentPage=async (request,response)=>{
    let {username,password}=request.body
    try{
        let data= await student_login.findOne({username,password})
        if(data){
            // response.send("logged in as student")
            // console.log(data.marks)
            response.render("studentpage",{data})
        }
        else{
            return response.render("homepage",{error:"<script>alert('wrong username or password')</script>"})
        }
    }
    catch(err){
        // response.render("homepage",{error:"<script>alert('wrong username or password')</script>"})
        response.send("error"+err)
    }
}
module.exports={
    StudentPage
}