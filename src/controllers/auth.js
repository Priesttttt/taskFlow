import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import  User  from "../modules/user.module.js"

const genToken = (id)=>{
    return jwt.sign({id } ,process.env.JWT_SECRET , {expiresIn : '7d'});
}

export const register = async  (req , res)=> {
    try{
       
    const {username ,email , password } = req.body;

    const userExis = await User.findOne({email});
    if(userExis){
      return res.status(400).json({message : "user already exists !!"});
    }

    const salt = await bcrypt.genSalt(10);
    const hashPass = await bcrypt.hash(password , salt);

    const user = await User.create({
        username, 
        email ,
        password : hashPass,
    });

    res.status(201).json({
        id : user.id,
        username : user.username,
        email : user.email,
        token : genToken( user.id)
    })
    

    }
    catch(err){
        res.status(500).json({message : err.message})
    }

}

export const login = async (req , res) =>{

    try{
      const {username , email , password} = req.body;
      
      const user = await User.findOne({email});
      if(!user){
        return res.status(400).json({message : "invalid id"});
      }

      const isMatch = await bcrypt.compare(password , user.password)
       if(!isMatch){
        return res.status(400).json({message : "invalid password"});
      }
      
       res.status(200).json({
        id : user.id,
        username : user.username,
        email : user.email,
        token : genToken( user.id)
    })
    
    }
    catch (err){
        res.status(500).json({message : err.message })
    }

}

