import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import users from '../../models/users.js';
import dotenv from 'dotenv'
dotenv.config()

export const register=async (req,res)=>{
    const {username, email, password}=req.body;
    if(!username || !email || !password){
        return res.status(400).json({message:"All fields are required"})
    }
    try {
        const user=await users.findOne({email:email})
        
        if(user){
            return res.status(400).json({
                success:false,
                message:"user already exists"
            })
        }

        const hashPass=await bcrypt.hash(password,10)
        const newUser=await users.create({username,email,password:hashPass})
        const token= jwt.sign({id:newUser._id,email,role:newUser.role},process.env.jwtKey || "myKey",{expiresIn:"2h"})
        return res.json({
            success:true,
            message:"user registered successfully",
            user:newUser,
            token
        })

        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"internal server error"
        })
    }
}

