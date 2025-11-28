const express=require("express")
const mongoose=require("mongoose")

mongoose.connect("mongodb://localhost:27017/examination_managment")

let studentSchema=mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    name:String,
    urn:String,
    fathers_name:String,
    mothers_name:String,
    mobile_no:Number,
    marks:{
        math:Number,
        science:Number,
        sst:Number,
        hindi:Number,
        english:Number,
    }
})

module.exports={
    studentSchema,
}