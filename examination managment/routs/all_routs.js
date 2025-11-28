const express=require("express")

let {HomePage}=require("../controllers/homepage.js")
let {AdminPage}=require("../controllers/adminpage.js")
let {StudentPage}=require("../controllers/studentpage.js")
let {TeacherPage,update_marks,get_marks}=require("../controllers/teacherpage.js")


const router=express.Router()


// rout for home page
router.get("/",HomePage)

router.post("/student",StudentPage)
router.post("/teacher",TeacherPage)
router.post("/admin",AdminPage)
router.post("/teacher/update-marks/:sub",update_marks)
router.get("/get-marks",get_marks)

module.exports= router

