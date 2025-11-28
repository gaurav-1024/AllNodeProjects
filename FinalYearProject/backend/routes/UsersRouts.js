const express = require('express');
const userRouter = express.Router();
const jwt =require("jsonwebtoken")
const secret="My Secret Key"
const {UserRegister}=require("../UserController/UserRegister")
const {UserLogin}=require("../UserController/UserLogin")
const {RecordTest,test_upload}=require("../UserController/RecordTest")
const {RecordChallenge,challenge_upload}=require("../UserController/RecordChallenge")




async function validate(req,res,next) {
    let token=req.headers["auth"].split(" ")[1]
     jwt.verify(token,secret,(error,payload)=>{
        if(error){
            res.json({status:"Invalid"})
        }
        req.user=payload

        next()

    })

}


userRouter.post('/register',UserRegister);
userRouter.post('/login',UserLogin);
userRouter.post('/videos',validate,test_upload.any(),RecordTest)
userRouter.post('/challenges/:id',validate,challenge_upload.single("video"),RecordChallenge)





module.exports = {
    userRouter
}
