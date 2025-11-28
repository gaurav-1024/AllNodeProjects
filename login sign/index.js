const express=require("express")
const mongoose=require("mongoose")
const path=require("path")
const {sendData,homePage,loginPage,signupPage,recieveData}=require("./controllers/url")
// const router=express.Router()

app=express()

// middlewares
app.use(express.json())
app.use(express.urlencoded({extende:false}))  //to fetch body of post request

// mongodbconnection
mongoose.connect("mongodb://localhost:27017/login_signup")
.then(()=> console.log("connection sucessful"))
.catch((err)=> console.log("error occoured", err))

// setting view engine
app.set("view engine","ejs")
app.set("views",path.resolve("./views"))

// routs
app.post("/register",sendData)
app.post("/login",recieveData)
app.get("/",homePage)
app.get("/signup",signupPage)
app.get("/login",loginPage)

app.listen("2000",()=>{
    console.log("server is starting")
})