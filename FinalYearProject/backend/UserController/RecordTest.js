const multer=require("multer")
const path = require("path")
const {user_upload_model}=require("../Model/connection")


const storage_configuration=multer.diskStorage({
    destination : (req,file,cb)=>{
        console.log("inside destination")
        console.log(file)
        cb(null,"Test_uploads/")
    },
    filename:(req,file,cb)=>{
        let videid=file.originalname.split("_")[1]
        cb(null,req.user.email+"_"+"video_"+videid+path.extname(file.originalname))
    }
})

const test_upload=multer({storage:storage_configuration});

async function RecordTest(req,res) {
    console.log(req.user)
    console.log("hii i am in")
    // console.log(req.files)
    const file_paths= req.files.map(url=>url.path)
    console.log(file_paths)
    await user_upload_model.updateOne({email:req.user.email},{$set:{test_videos:file_paths}},{upsert:true})
    res.json({status:"Ok"})
}

module.exports={
    RecordTest,
    test_upload,
}