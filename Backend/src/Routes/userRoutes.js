const express = require('express');
const isAuth = require('../middleware/isAuth');
const { getCurrentUser, saveCart, getCart } = require('../controller/userController');

let userRoutes = express.Router();

userRoutes.get("/getcurrentusers", isAuth, getCurrentUser);

// 🔹 New APIs
userRoutes.post("/cart", isAuth, saveCart);   // save cart to DB
userRoutes.get("/cart", isAuth, getCart);     // fetch cart from DB

module.exports = userRoutes;
