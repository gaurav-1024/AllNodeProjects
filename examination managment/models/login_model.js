const mongoose=require("mongoose")
let {studentSchema,teacherSchema,adminSchema}=require("../connection/student_data")

let student_login=mongoose.model("student_data",studentSchema)
let teacher_login=mongoose.model('teacher_data',teacherSchema)
let admin_login=mongoose.model("admin_data",adminSchema)

module.exports={
    student_login,
    teacher_login,
    admin_login
}