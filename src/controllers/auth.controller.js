const { signup, login } = require("../services/auth.service");

exports.signup = async (req, res) => {
    console.log("✅ signup controller hit")
    const { name, email, password } = req.body
    try {
        const response = await signup(name, email, password)
        res.status(201).json(response)
    } catch (error) {
        res.status(error.status || 500).json({ success: false, message: error.message || "Server error" })
    }
}

exports.login = async (req, res) => {
    const { email, password } = req.body
    try {
        const response = await login(email, password)
        res.status(200).json(response)
    } catch (error) {
        res.status(error.status || 500).json({ success: false, message: error.message || "Server error" })
    }
}