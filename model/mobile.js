const mongoose = require("mongoose")

const mobileSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    mobileType:{
        type:String,
        default:"customer"
    },
    charger:{
        type:mongoose.SchemaTypes.ObjectId,
        ref:"charger1"
    }
},{timestamps:true})

module.exports = mongoose.model("Mobile1",mobileSchema)