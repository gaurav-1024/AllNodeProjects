


function homepage(req,res){
    let error1=req.session.error || null
    req.session.error=null;
    console.log(error1)
    res.render("hello",{error1})
}

module.exports={
    homepage,
}