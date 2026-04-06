const bcrypt = require('bcrypt')
const User = require('../models/user.model')
const Token = require('../models/token.model')
const { generateToken, generateRefreshToken } = require('../utils/generateToken')

const signup = async (name, email, password) => {
    console.log("✅ signup service hit", { name, email })
    
    let user = await User.findOne({ email })
    console.log("✅ DB queried, user:", user)
    
    if (user) throw { status: 400, message: "User already exists" }

    const hashedPassword = await bcrypt.hash(password, 10)
    console.log("✅ password hashed")

    user = new User({ name, email, password: hashedPassword })
    await user.save()
    console.log("✅ user saved")

    const accessToken = generateToken(user._id)
    const refreshToken = generateRefreshToken(user._id)

    await Token.create({
        userId: user._id,
        token: refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    })

    return { message: "User registered successfully", data: { accessToken, refreshToken } }
}

const login = async (email, password) => {
    const user = await User.findOne({ email })
    if (!user) throw { status: 400, message: "User does not exist" }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) throw { status: 400, message: "Invalid credentials" }

    await Token.deleteMany({ userId: user._id })

    const accessToken = generateToken(user._id)
    const refreshToken = generateRefreshToken(user._id)

    await Token.create({
        userId: user._id,
        token: refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    })

    return { message: "Login successful", data: { accessToken, refreshToken } }
}

module.exports = { signup, login }