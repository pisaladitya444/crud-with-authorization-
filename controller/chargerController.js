const Charger = require("../model/charger")

exports.getCharger = async (req ,res)=>{
    try {
        const data = await Charger.find().populate("charger")
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}

exports.postCharger = async (req,res)=>{
    try {
        const chargerExist = await Charger.findOne({name:req.body.name})
        if(!chargerExist) return res.json({errors:true,message:"charger exist"})
        
        const data = await Charger.create(req.body)
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}