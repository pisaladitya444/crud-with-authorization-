const {getCharger,postCharger} = require("../controller/chargerController")
const admin = require("../middelweare/admin")
const auth = require("../middelweare/auth")

const route = require("express").Router()

route.get("/",getCharger)
route.post("/",[auth,admin],postCharger)

module.exports = route


