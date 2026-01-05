const mongoose = require("mongoose")

const chargerSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
},{timestamps:true})

module.exports = mongoose.model("Charger1",chargerSchema)
