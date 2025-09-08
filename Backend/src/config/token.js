
const jwt = require("jsonwebtoken");

const GenerateToken = async (userId) => {
  try {
    let token = jwt.sign(
      { userId },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    return token;
  } catch (error) {
    console.log("Token Error", error.message);
  }
};

module.exports = GenerateToken;
