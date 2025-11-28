
const{user_registration_model}=require("../Model/connection")

async function UserRegister(req,res){
    console.log("rotu me khusa")
    let {name,age,height,weight,address,pin_code,email,password}=req.body
    // console.log(name)
    // console.log(age)
    // console.log(height)
    // console.log(weight)
    // console.log(address)
    // console.log(pin_code)
    let data=await user_registration_model.create({name:name,age:age,height:height,weight:weight,address:address,pin_code:pin_code,email:email,password:password})
    res.json({status:"Ok"})
}

module.exports={
    UserRegister,
}