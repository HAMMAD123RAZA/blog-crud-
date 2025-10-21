import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import users from '../../models/users.js';
import dotenv from 'dotenv'
dotenv.config()

export const login=async (req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({message:"All fields are required"})
    }
    try {
     const user=await users.findOne({email:email})
     if(!user){
        return res.status(400).json({
            success:false,
            message:"user not found"
        })
     }
     const isMatch=await bcrypt.compare(password,user.password)   
     if(!isMatch){
        return res.status(400).json({
            success:false,
            message:"invalid credentials"
        })
     }
     const token=jwt.sign({id:user._id,email,role:user.role},process.env.jwtKey,{expiresIn:"2h"})
     return res.json({
        success:true,
        message:"user logged in successfully",
        token
     })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"internal server error"
        })
    }
}
