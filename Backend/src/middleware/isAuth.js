const jwt=require('jsonwebtoken')

const isAuth=async(req,res,next)=>{
    try {
        let {token}=req.cookies

        if(!token){
            return res.status(401).json({message:"User does not have Token!"})
        }
        
        let verifyToken=jwt.verify(token,process.env.JWT_SECRET)
        if(!verifyToken){
            return res.status(401).json({message:"Invalid Token!"})
    }
    req.userId=verifyToken.userId
    next()
    } catch (error) {
        console.log("IsAuth Error");
        return res.status(401).json({
            message:`IsAuth error ${error}`
        })
    }
}

module.exports=isAuth