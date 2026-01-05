const jwt = require("jsonwebtoken")

module.exports = async (req, res, next) => {
    try {
        const token = req.header("auth-token")
        const mobile = await jwt.decode(token)
        if (mobile.role !== "admin") return res.json({ errors: false, message: "u are not admin" })
        next()
    } catch (error) {
        return res.status(500).json({ errors: true, message: error.message })
    }
}