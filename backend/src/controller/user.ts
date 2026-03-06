import User from "../models/User.js"
import type{ Request, Response } from "express";
export const getUser=async(req:Request,res:Response)=>{
        try{
            const email=req.query.email as string
                const users=await User.find({email})
    res.status(200).json(users)
        
        }catch{
                res.status(500).json({message:"something went wrong"})
        }
    
}
export const AddUser=async(req:Request,res:Response)=>{
    try{
        if(!req.body)
            return res.status(400).json({message:"no data provided"})
        const user=await User.create(req.body)
  res.status(200).json(user)
    
    }catch{
        res.status(500).json({message:"something went wrong"})
    }
  
}