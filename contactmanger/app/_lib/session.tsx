import { cookies } from "next/headers";
import { UserType } from "../_types/user";

//set session cookies
export const setSesssion=async(user:UserType)=>{
    try{
        const cookiesStore=await cookies();
 cookiesStore.set("session",JSON.stringify(user),{
    httpOnly:true,
    secure:process.env.NODE_ENV=="production",
    maxAge:60*60*24*7,
    path:"/"
  })
    }catch{

    }
}
//get session cookies
export const getSesssion=async():Promise<UserType|null>=>{
    try{
    const session=await cookies()
    const sessionCookies=session.get("session")?.value;
    if(!sessionCookies) return null;
   const user=JSON.parse(sessionCookies) as UserType;
   return user
    }catch{
        return null;
    }
}
//delete session cookies
export const deleteSession=async()=>{
    const cookiesStore=await cookies();
    cookiesStore.delete("session");
}
   
