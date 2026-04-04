import express from 'express';
import mongoose from 'mongoose'
import dotenv from 'dotenv/config'
import authRoutes from './routes/user.routes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({origin:'http://localhost:5173',credentials:true}))

app.use('/api/user',authRoutes);

const start = async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database connected successfully");
    
        app.listen(8000, ()=>{
            console.log("app listining at port 8000");
        })
    } catch (error) {
        console.log("Database connnection failed");
    }
}

start();