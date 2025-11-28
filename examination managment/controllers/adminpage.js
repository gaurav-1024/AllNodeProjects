
const {admin_login}=require("../models/login_model")

let AdminPage=async (request,response)=>{
    let {username,password}=request.body
    try{
        let data= await admin_login.findOne({username,password})
        if(data){
            response.send("logged in as admin")
        }
        else{
            return response.render("homepage",{error:"<script>alert('wrong username or password')</script>"})
        }
        

    }
    catch(err){
        // response.render("homepage",{error:"<script>alert('wrong username or password')</script>"})
        // response.redirect("/",{error:"hello"})
        response.send("some error occoured plz try again")
    }
}
module.exports= {
    AdminPage

}