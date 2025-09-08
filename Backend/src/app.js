const express=require('express')
const app=express();
const cookieParser=require('cookie-parser');
const authRouters = require('./Routes/authRoutes');
const cors=require('cors');
const userRoutes = require('./Routes/userRoutes');
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))


app.use('/api/auth',authRouters)
app.use("/api/user",userRoutes)

module.exports=app