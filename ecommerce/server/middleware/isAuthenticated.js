import jwt from 'jsonwebtoken'
import { User } from '../models/userModel.js';
export const isAuthenticated = async(req,res,next) => {
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader){
            return res.status(400).send({
                success:false,
                message:'Token is missing'
            })
        }
        const token = authHeader.split(" ")[1];
        let decode
        try{
            decode = jwt.verify(token,process.env.SECRET_KEY);
        }catch(err){
            if(err.name === "TokenExpiredError"){
                 return res.status(400).send({
                    success:false,
                    message:'The registration token is expired'
                })
            }
            return res.status(400).send({
                success:false,
                message : 'Access token is missing or invalid'
            })
        }
        const user = await User.findById(decode.id);
        if(!user){
            return res.status(400).send({
                success:false,
                message:'User not found'
            })
        }
        req.user = user;
        req.id = user._id;
        next();
    }catch(err){
        return res.status(500).send({
            success : false,
            message : err.message
        })
    }
}

export const isAdmin = (req,res,next) => {
    if(req.user && req.user.role === "admin"){
        next();
    }else{
         return res.status(403).send({
            success:false,
            message:"Access denied admins only"
        })
    }
}