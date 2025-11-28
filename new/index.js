const express=require("express")
const path=require("path")
const urlRouts=require("./routs/all_routs")
const session=require("express-session")


let app=express()
app.use(express.static(path.resolve("./views")))
app.use(express.urlencoded())
app.use(session({secret:"this is my secrete"}))
app.set("view engine", "ejs")
app.set("views",path.resolve("./views/ejs_files"))
app.use("/",urlRouts)


app.listen("2000",(req,res)=>{
    console.log("server is starting")
})