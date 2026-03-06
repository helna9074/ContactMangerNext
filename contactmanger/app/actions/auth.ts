"use server"

import axios from "axios"
import { redirect } from "next/navigation"
import { UserType } from "../_types/user"
import { deleteSession, setSesssion } from "../_lib/session"

const BASE_URL="http://localhost:5000"
const API=axios.create({
    baseURL:BASE_URL,
    timeout:1000,
    headers:{
        "Content-Type":"application/json"
    }
})
export const loginAction=async(formData:FormData)=>{
    console.log("formDAta",formData)
    try{
  const response=await API.get(`/user?email=${formData.get(
    "email"
  )}&password=${formData.get("password")}`)
  const user:UserType=response.data[0]
  if(!user) throw new Error("invalid Credintials")
    //set user in cookies
    await setSesssion({name:user.name,email:user.email,_id:user._id})
  
    }catch(error){
throw new Error("Failed to login")
    }
    redirect("/contact")

}  
export const logoutAction=async()=>{
    await deleteSession();
    redirect('/login')
}
//server action must be an async function