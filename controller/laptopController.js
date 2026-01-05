const Laptop = require("../model/laptop")

exports.getLaptop = async (req ,res)=>{
    try {
        const data = await Laptop.find()
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}

exports.postLaptop = async (req,res)=>{
    try {
        const data = await Laptop.create(req.body)
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}
