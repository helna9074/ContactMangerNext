"use server"
import { revalidatePath } from "next/cache";
import { createContact, deleteContact, updateContact } from "../api/contact";
import { getSesssion } from "../_lib/session";
import { ContactType } from "../_types/contact";
import axios from "axios";

export const createContactAction=async(prevState:any,formData:FormData)=>{
   if(!formData){
    return {error:"form data is missing"}
   }
    const user=await getSesssion()
    const newContact:ContactType={
      name:formData.get("name") as string,
      email:formData.get("email") as string,
      userId:user?._id
    }
  try{
    const {data}=await createContact(newContact)
    revalidatePath("/contact")
    return {success:true}
    
  }catch(error){
    console.log(error)
return {error:"Failed to create contact"}
 
  }
}
export const updateContactAction=async(prevState:any,formData:FormData)=>{
  const id=formData.get("id") as string;
  if(!formData){
    return {error:"form data is missing"}
   }
    const user=await getSesssion()
    const newContact:ContactType={
      name:formData.get("name") as string,
      email:formData.get("email") as string,
      userId:user?._id
    }
  try{
    const {data}=await updateContact(id,newContact)
    revalidatePath("/contact")
    return {success:true}
    
  }catch(error){
    console.log(error)
return {error:"Failed to updating  contact"}
 
  }
}
export const deleteContactAction=async(prevState:any,formData:FormData)=>{
  const id=formData.get("id") as string;
  try{
 const response = await deleteContact(id)
   //revalidate cache
   revalidatePath("/contact")
   return {sucess:true}
  }catch(error){
console.log("error deleting contact",error)
return {error:"Failed to delete contact"}
  }
}