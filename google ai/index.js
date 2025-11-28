
const { urlencoded, json } = require('body-parser');
const express=require('express')
const session=require("express-session")

const path=require('path');

const app=express();

app.use(express.urlencoded());
app.set("view engine","ejs");
app.set("views",path.resolve("./views"))
app.use(express.static(path.resolve("./views")))
app.use(session({secret:"helll"}))




app.get("/",(req,res)=>{
    let desc=req.session.desc
    req.session.desc=null
    res.render('home',{desc});
})

app.post("/details",async (req,res)=>{
    let {prompt}=req.body;
    const { GoogleGenerativeAI } = require("@google/generative-ai");
    try{

    
    const genAI = new GoogleGenerativeAI("AIzaSyCWAPOyrx820BBAQRR8-bZ29AhcvaBM1M4");
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const result = await model.generateContent(prompt);
    
    
    // res.send(result)
    // let obj=JSON.parse(result.response.text().replace())
    // console.log(obj.skills)
    // console.log(obj.objective)
    req.session.desc=result.response.text();
    res.redirect('/')
    }
    catch{
        req.session.desc="server is busy try again"
    }
})

app.listen("2000",()=>{
    console.log("server is starting");
})


