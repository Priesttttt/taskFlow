import jwt from "jsonwebtoken"
import User from "../modules/user.module.js"



export const protect = (req , res , next) =>{

    try{
          const authHeader = req.headers.authorization;

          if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(404).json({message : "no token found"})
          }

          const token = authHeader.split(" ")[1];
          const decoded = jwt.verify(token , process.env.JWT_SECRET)

          req.user = decoded;

          next()
;
          
    }
    catch(err){
       return  res.status(500).json({message : " yeyyyy failed"})
    }

}