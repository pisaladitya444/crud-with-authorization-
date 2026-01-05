const {getLaptop,postLaptop} = require("../controller/laptopController")

const route = require("express").Router()

route.get("/",getLaptop)
route.post("/",postLaptop)

module.exports = route

