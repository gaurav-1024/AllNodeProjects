
const express=require("express")
const{homepage}=require("../controllers/homepage")
const{studentpage}=require("../controllers/studentpage")
const{adminpage}=require("../controllers/adminpage")
const{teacherpage}=require("../controllers/teacherpage")
const{adminoptions}=require("../controllers/adminoptions")
const{studentLogin,teacherLogin,adminLogin}=require("../controllers/login")
const{updatemarkspage}=require("../controllers/updatemarks")
const{showmarks}=require("../controllers/showmarks")
const{declear_result}=require("../controllers/updateResult.js")
const{notifications}=require("../controllers/notifications")
const{updateNotification}=require("../controllers/updateNotification")
const router=express.Router()

router.get("/",homepage)
router.post("/student",studentLogin)
router.post("/teacher",teacherLogin)
router.post("/admin",adminLogin)
router.get("/studentDashbord",studentpage)
router.get("/teacherDashbord",teacherpage)
router.get("/adminDashbord",adminpage)
router.post("/teacher/updatemarks",updatemarkspage)
router.get("/teacher/showmarks",showmarks)
router.get("/others/:option",adminoptions)
router.post("/admin/updateResult",declear_result)
router.get("/notification",notifications)
router.post("/updateNotification",updateNotification)


module.exports={
    router,
}