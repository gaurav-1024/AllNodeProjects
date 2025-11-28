const mongoose=require("mongoose")
mongoose.connect("mongodb://localhost:27017/examination_managment")

let student_schema=mongoose.Schema({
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
    mobile_no:String,
    dob:String,
    course:String,
    semester:String,
    marks:{
        mm:Number,
        daa:Number,
        ij:Number,
        soa:Number,
        sed:Number
    },
    notification:Number
})

let teacher_schema=mongoose.Schema({
    name:String,
    username:String,
    password:String,
    subject:String
})
let admin_schema=mongoose.Schema({
    name:String,
    username:String,
    password:String

})
let others_shema=mongoose.Schema({
    result:Number,
    timetable:String,
    notification:Array

})
let student_login=mongoose.model("student_data",student_schema)
let teacher_login=mongoose.model("teacher_data",teacher_schema)
let admin_login=mongoose.model("admin_data",admin_schema)
let others_option=mongoose.model("others",others_shema)

module.exports={
    student_login,
    teacher_login,
    admin_login,
    others_option,
}