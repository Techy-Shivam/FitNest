const express = require('express')
const { register, login, logout, googleLogin } = require('../controller/authController')

const authRouters=express.Router()

authRouters.post("/register",register)
authRouters.post("/login",login)
authRouters.get("/logout",logout)
authRouters.post("/googlelogin",googleLogin)

module.exports=authRouters