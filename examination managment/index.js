const express=require('express')
const urlRout=require("./routs/all_routs")
const path=require("path")

let app=express()

app.set("view engine","ejs")

// this is setting views folder for ejs files
app.set("views",path.resolve("./views/ejs_files"))
// this is setting views for other static files like css and javascript
app.use(express.static(path.resolve("./views")))
// to fetch data from urls5
app.use(express.urlencoded())
app.use("/",urlRout)



app.listen("2000",()=>{
    console.log("server is starting")
})