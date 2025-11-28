const e = require("express")
const express=require("express")
const mongoose=require("mongoose")
const path=require("path")

let app=express()

app.set("view engine","ejs")
app.set("views",path.resolve("./views"))
app.use(express.static(path.resolve("./views")))

app.get('/',(request,response)=>{
    response.render('hello')
})

app.get("/hello",(request,response)=>{
    response.json({
        "name":"gaurav",
    })
})

app.listen("2000",()=>{
    console.log("server is starting")
})