import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
export const authenticateToken=(req,res,next)=>{

    const authHeader=req.headers['authorization'];
    const token=authHeader && authHeader.split(' ')[1];

    if(!token) return res.status(403).json({message:"token required!"});
    jwt.verify(token,process.env.JWT_SECRET,(err,user)=>{
        if(err) return res.status(401).json({mgs:"invalid token!"});
        req.user=user;
        next();
    });

}

export const isDriver=(req,res,next)=>{
        if(req.user.role!=="driver"){
            return res.json({message:"you are not driver!"})
        }
        next();
    }

    export const isParkingManager=(req,res,next)=>{
        if(req.user.role!=="parking manager"){
            return res.json({message:"you are not driver!"})
        }
        next();
    }