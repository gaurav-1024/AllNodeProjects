
let {registration_model}=require("../model/connection")

function RegisterHandel(req,res){
    let {name,email,password}=req.body
    registration_model.insertOne(
        {"name":name,"email":email,"password":password}
    )
    res.json({status:"done"})

}

module.exports={
    RegisterHandel,
}