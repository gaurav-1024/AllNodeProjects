const express = require("express")
const mongoose = require("mongoose")

const signup_schema =mongoose.Schema({
    name:{
        type:String,
        required: true
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
})

const signup_model=mongoose.model("signups",signup_schema)

module.exports={
    signup_model,
}