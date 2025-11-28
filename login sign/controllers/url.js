
const { request } = require("express")
const {signup_model}=require("../model/signup")

const sendData= async (request,response)=>{
    let {name,username,password}= request.body
    try{
    await signup_model.create({
        name:name,
        username:username,
        password:password,
    })
   response.render('home')
    }
    catch(err){
        response.send("nhi hua be ")
    }
}

const recieveData =async (request,response)=>{
    let {username,password}= request.body
    try{
        let data= await signup_model.findOne({username:username})
        // console.log(data.name)
        if(data.password==password){
            // response.send(`${data.name} mubrak ho aap hue h`)
            response.render('individual_page.ejs',{name:data.name})
        }
        else{
            // response.send("na ho paiga")
            response.render('login',{error:"<script>alert(`hello`)</script>"})

        }

    }
    catch(err){
        response.send("sorry bhai ye error aa gya mere bap"+err)
    }
}
const homePage= async (request,response)=>{
    response.render('home')
}
const signupPage= async (request,response)=>{
    response.render('signup')
}
const loginPage= async (request,response)=>{
    response.render('login',{error:""})
}

module.exports={
    sendData,
    homePage,
    loginPage,
    signupPage,
    recieveData
}