const Mobile = require("../model/mobile")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


exports.getMobile = async (req ,res)=>{
    try {
        const data = await Mobile.find()
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}


exports.postMobile = async (req,res)=>{
    try {
        const mobileExist = await Mobile.findOne({name:req.body.name})
        if(mobileExist) return res.status(500).json({errors:true,message:"mobile exist"})

        req.body.password = await bcrypt.hash(req.body.password,10)

        const data = await Mobile.create(req.body)
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}

exports.loginMobile = async (req,res)=>{
    try {
        const mobileExist = await Mobile.findOne({name:req.body.name})
        if(!mobileExist) return res.json({errors:true,message:"name or password invalied"})
        
        const passwordConform = await bcrypt.compare(req.body.password,mobileExist.password)
        if(!mobileExist) return res.json({errors:true,message:"name or password invalied"})

        const token = await jwt.sign({id:mobileExist._id,role:mobileExist.role},process.env.SEC)
        return res.json({errors:false,data:{token:token,mobile:mobileExist}})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}


