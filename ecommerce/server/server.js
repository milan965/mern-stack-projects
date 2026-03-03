import express from 'express';

const app = express();

import cors from 'cors'

const PORT = process.env.PORT || 5000;

import 'dotenv/config'

import connectDB from './database/db.js'; 
connectDB() 

import userRoute from './routes/userRoute.js';
import productRoute from './routes/productRoute.js'
import cartRoute from './routes/cartRoute.js'


app.use(express.json());

app.use(cors({
    origin:'http://localhost:5173', 
    credentials:true
}))

app.use('/api/v1/user',userRoute);
app.use('/api/v1/product',productRoute)
app.use('/api/v1/cart',cartRoute)


app.listen(PORT,(err)=>{
    if(err){
        console.log("server is not start");
    }
    console.log(`server is start :- ${PORT}`); 

})