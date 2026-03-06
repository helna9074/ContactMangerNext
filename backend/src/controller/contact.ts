import Contact from "../models/Contact.js"
import type{ Request, Response } from "express";
export const getContact=async(req:Request,res:Response)=>{
    try{
        
        const userId=req.query.userId as string
        const contacts=await Contact.find({userId})
  res.status(200).json(contacts)
    
    }catch{
        res.status(500).json({message:"something went wrong"})
    }
  
}
export const getContactById=async(req:Request,res:Response)=>{
    try{
        
        const id=req.params.id as string
    const contacts=await Contact.findById(id)
  res.status(200).json(contacts)
    
    }catch{
        res.status(500).json({message:"something went wrong"})
    }
  
}
export const AddContact=async(req:Request,res:Response)=>{
    try{
        console.log("this is the boyd",req.body)
        if(!req.body)
            return res.status(400).json({message:"no data provided"})
        const contact=await Contact.create(req.body)
  res.status(200).json(contact)
    
    }catch{
        res.status(500).json({message:"something went wrong"})
    }
  
}
export const deleteContact=async(req:Request,res:Response)=>{
    console.log("delete call gettted here")
    const id=req.params.id as string
    const contacts=await Contact.findByIdAndDelete(id)
    return res.status(200).json({sucess:true,contacts})
}
export const UpdateContact=async(req:Request,res:Response)=>{
    try{
        console.log("this is the boyd",req.body)
        const id=req.params.id as string
        if(!req.body)
            return res.status(400).json({message:"no data provided"})
        const contact=await Contact.findByIdAndUpdate(id,req.body)
  res.status(200).json(contact)
    
    }catch{
        res.status(500).json({message:"something went wrong"})
    }
  
}