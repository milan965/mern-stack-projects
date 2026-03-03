import express from 'express'

const routes = express.Router();

import {isAuthenticated} from "../middleware/isAuthenticated.js"

import { addToCart, getCart, removeCart, updateQuantity } from '../controllers/CartController.js';



routes.get('/get',isAuthenticated,getCart)
routes.post('/add',isAuthenticated,addToCart)
routes.put('/update',isAuthenticated,updateQuantity)
routes.delete('/remove',isAuthenticated,removeCart)


export default routes;