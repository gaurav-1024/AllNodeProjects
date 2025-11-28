const express=require("express")
let router=express.Router()
let {homepage}=require("../controllers/homepage")
let {studentpage}=require("../controllers/studentpage")


router.get("/",homepage)
router.post("/student",studentpage)



module.exports=router