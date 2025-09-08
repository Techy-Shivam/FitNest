const GenerateToken = require('../config/token')
const userModel = require("../models/UserModel");
const validator = require('validator')
const bcrypt = require('bcryptjs');
const UserModel = require('../models/UserModel');
//registerAuth--->
const register = async (req, res) => {

    try {
        const { name, email, password } = req.body;
        const existingUser = await userModel.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: "User Already exist!" })
        }
        if (!validator.isEmail(email)) {
            return res.status(400).json({ message: "Enter Valid email!" })
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Enter Strong Password!" })
        }
        //making a password more secure--->
        let hashPassword = await bcrypt.hash(password, 10)

        const user = await userModel.create({ name, email, password: hashPassword })
        let token = await GenerateToken(user._id)
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
          return res.status(200).json({
            success: true,
            message: "Registration successful",
            user: { id: user._id, name: user.name, email: user.email }
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: `Register error ${error}`
        })
    }
}

//LoginAuth---->

const login = async (req, res) => {
    try {
        const { email, password } = req.body

        let user = await userModel.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: "User Not Found!" })
        }
        let pass = await bcrypt.compare(password, user.password)
        if (!pass) {
            return res.status(400).json({ message: "Incorrect Password!" })
        }
        let token = await GenerateToken(user._id)
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
          return res.status(200).json({
            success: true,
            message: "Login successful",
            user: { id: user._id, name: user.name, email: user.email }
        })
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            message: `Login error ${error}`
        })
    }
}

//LogOut--->
const logout = async (req, res) => {
    try {
        res.clearCookie("token")
        return res.status(200).json({ success: true, message: "Logout successful!" })
    } catch (error) {
        console.log("logout error");
        res.status(500).json({
            message: `LogOut error: ${error}`
        })
    }
}

const googleLogin = async(req,res)=>{
    try {
        let {name,email}=req.body
        let user = await userModel.findOne({ email })
        if (!user) {
           user=await UserModel.create({name , email})
        }
        
        let token = await GenerateToken(user._id)
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
          return res.status(200).json({
            success: true,
            message: "Login successful",
            user: { id: user._id, name: user.name, email: user.email }
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: `GoogleLoginIn error ${error}`
        })
    }
}

module.exports = {
    register,
    login,
    logout,
    googleLogin
}