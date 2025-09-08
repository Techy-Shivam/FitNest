const express=require('express')
const app=express();
const cookieParser=require('cookie-parser');
const authRouters = require('./Routes/authRoutes');
const cors=require('cors');
const userRoutes = require('./Routes/userRoutes');
const path=require('path')
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.static(path.join(__dirname,'../public')));


app.use('/api/auth',authRouters)
app.use("/api/user",userRoutes)
app.get("*name",(req,res)=>{
    res.sendFile(path.join(__dirname,'../public/index.html'))
})
module.exports=app