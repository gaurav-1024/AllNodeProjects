
let HomePage= (request,response)=>{
    // response.send("hello this is from node server")
    response.render('homepage',{error:""})
}

module.exports={
    HomePage,  
}