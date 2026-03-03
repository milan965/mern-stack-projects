import express from 'express'

const routes = express.Router();

import { addProduct, deleteProduct, getAllProduct, upadteProduct } from "../controllers/ProductController.js"

import {isAuthenticated,isAdmin} from "../middleware/isAuthenticated.js"

import {multipleUpload} from "../middleware/multer.js"

routes.post('/add',isAuthenticated,isAdmin,multipleUpload,addProduct)
routes.get('/getallproducts',getAllProduct)
routes.delete('/delete/:productId',isAuthenticated,isAdmin,deleteProduct)
routes.put('/update/:productId',isAuthenticated,isAdmin,multipleUpload,upadteProduct)


export default routes;