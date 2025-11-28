const express=require("express")
const mongoose =require("mongoose")
const {createShortUrl,getShortUrl}=require("../controllers/url")
const router=express.Router();

router.post("/",createShortUrl)
router.get("/:id",getShortUrl)


module.exports=router