const express=require("express")

let app=express()
app.use(express.json())
app.use(express.urlencoded({extende:false}))

app.get("/",(request,response)=>{
    console.log(request.body)
    // console.log(request.url.name )
    response.send("hello from express")

})

app.listen("2000",()=>{
    console.log("server is starting")
})