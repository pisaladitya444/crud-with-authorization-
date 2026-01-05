const express = require("express")
const mongoose = require("mongoose")
const cros = require("cors")

const mobileRoute = require("./routes/mobileRoutes")
const chargerRoute = require("./routes/chargerRoutes")
const laptopRoute = require("./routes/laptopRoutes")
require("dotenv/config")

const app = express()
app.use(express.json())
app.use(cros())

app.get("/",(req,res)=>{
    res.send("home")
})


app.use("/api/mobile",mobileRoute)
app.use("/api/charger",chargerRoute)
app.use("/api/laptop",laptopRoute)


app.listen(process.env.PORT || 5000,()=>{
    console.log("listening on port");
})


async function db() {
    try {
        const res = await mongoose.connect(process.env.DB)
        console.log(res.default.STATES.connected);
    } catch (error) {
        console.log(error.message);
    }
}

db()

