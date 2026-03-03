import express from 'express';

import dotenv from 'dotenv/config.js';

import { v2 as cloudinary } from 'cloudinary'

const PORT = process.env.PORT

const app = express();

//database connected
import connectDB from './config/db.js';
connectDB()

//cloudinary setup
cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key : process.env.API_KEY,
    api_secret:process.env.API_SECRET
})

//middleware
app.use(express.urlencoded());

import indexRoute from './routes/indexRoute.js'
app.use('/api/v1',indexRoute)

app.listen(PORT , (err)=>{
    if(err){
        console.log(`server is start not port`);
        return false
    }
    console.log(`server is start :- ${PORT}`);
    
})