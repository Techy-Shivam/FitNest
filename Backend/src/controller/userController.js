const UserModel = require("../models/UserModel");

// get logged in user details
const getCurrentUser = async (req, res) => {
  try {
    const user = await UserModel.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: "Error getting user", error });
  }
};

// save cart in DB
const saveCart = async (req, res) => {
  try {
    const { cart } = req.body;
    const user = await UserModel.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.cartData = cart || {};
    await user.save();
    res.json({ success: true, cart: user.cartData });
  } catch (error) {
    res.status(500).json({ message: "Error saving cart", error });
  }
};

// get cart from DB
const getCart = async (req, res) => {
  try {
    const user = await UserModel.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ success: true, cart: user.cartData || {} });
  } catch (error) {
    res.status(500).json({ message: "Error getting cart", error });
  }
};

module.exports = { getCurrentUser, saveCart, getCart };
