const {studentSchema}=require("../connection/new_connection")
const mongoose=require("mongoose")



let student_model=mongoose.model("student_data",studentSchema)

module.exports={
    student_model,
}