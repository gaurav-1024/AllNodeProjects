

let homepage= async (req,res)=>{
    // res.send("Hello from homepage")
    const error=req.session.error || null
    req.session.error=null
    res.render("homepage",{error})
}

module.exports ={
    homepage,
}