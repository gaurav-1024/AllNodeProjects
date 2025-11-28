  const {others_option}=require("../model/connection")
  
  async function declear_result(req,res) {
    if(req.session.a_userid){
     await others_option.updateOne({result:0},{$set:{result:1}})
     req.session.result="Decleared"
     res.redirect("/adminDashbord")
    }
  }

  module.exports={
    declear_result,
  }