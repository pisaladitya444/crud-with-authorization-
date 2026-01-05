const {getMobile,postMobile, loginMobile} = require("../controller/mobileController")

const route = require("express").Router()

route.get("/",getMobile)
route.post("/",postMobile)
route.post("/login",loginMobile)

module.exports = route


