const mongoose = require("mongoose")

const laptopSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    }
},{timestamps:true})

module.exports = mongoose.model("Laptop",laptopSchema)

