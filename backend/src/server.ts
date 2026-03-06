import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import mainRouter from './Router/mainRouter.js'
import connectDB from './config/db.js'

dotenv.config()
const app=express()
//connect to database
connectDB()
app.use(cors({
    origin:"*"
}))
app.use(express.json())
app.use('/',mainRouter)
const PORT=process.env.PORT
app.listen(PORT,()=>console.log(`Server is running on port ${PORT}`))
