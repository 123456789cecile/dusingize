import jwt from "jsonwebtoken"

const protect=(req,res,next)=>{
    const authHeader=req.headers.authorization;
    if(!authHeader?.startsWith('Bearer '))
        return res.status(401).json({message:"no token provided"});

    const token=authHeader.split(' ')[1];
    try{
        req.user=jwt.verify(token,process.env.JWT_SECRET);
        next();
    }
    catch(error){
        res.status(401).json({message:"invalid token or expired token"})
    }
}
export default protect;