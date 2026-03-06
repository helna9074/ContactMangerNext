import mongoose from "mongoose";

const connectDB=async()=>{
    try {
        const mongoUrl=process.env.MONGO_URL;
        if(!mongoUrl){
            throw new Error('MONGO_URL is not defined')
        }
        await mongoose.connect(mongoUrl)
        console.log('Connected to MongoDB')
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}
export default connectDB