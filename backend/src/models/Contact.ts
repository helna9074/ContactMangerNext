import mongoose from "mongoose";
const Shema=mongoose.Schema
const ContactSchema=new Shema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    message:{type:String,default:null},
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true}
})
export default mongoose.model("Contact",ContactSchema)