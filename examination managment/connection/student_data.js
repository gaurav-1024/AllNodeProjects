let mongoose=require("mongoose")

mongoose.connect("mongodb://localhost:27017/examination_managment")

let studentSchema=mongoose.Schema({
    username:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true
    },
    name:String,
    urn:String,
    father_name:String,
    mother_name:String,
    marks:{
        mm:Number,
        daa:Number,
        ij:Number,
        soa:Number,
        sed:Number
    }

})

let teacherSchema=mongoose.Schema({
    username:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true
    },
    name:String,
    subject:String

})
let adminSchema=mongoose.Schema({
    username:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true
    },
    name:String


})
module.exports={
    studentSchema,
    teacherSchema,
    adminSchema,
}