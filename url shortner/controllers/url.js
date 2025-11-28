const shortid = require('shortid');
const {urls_schema}=require("../connection/url")
const mongoose= require("mongoose")

const url=mongoose.model("urls",urls_schema)
const createShortUrl=async (request,response)=>{
    let body =request.body;
    // console.log(body)
    let new_obj=url.create({
        shortid:shortid(8),
        redirect_url:body.url
    }
    )
    response.json(new_obj)
    
}

const getShortUrl=async (request,response)=>{
let id=request.params.id
let orignal_url= await url.findOne({shortid:`${id}`})
response.redirect(orignal_url.redirect_url)
// response.send(orignal_url.redirect_url)
}

module.exports={
    createShortUrl,
    getShortUrl,
}