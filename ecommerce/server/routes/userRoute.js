import express from 'express'

import { singleUpload } from '../middleware/multer.js';

import { allUser, changePassword, forgotPassword, getUserById, login, logout, register, reVerify, updateUser, verify, verifyOtp } from '../controllers/UserController.js'
import { isAdmin, isAuthenticated } from '../middleware/isAuthenticated.js';

const routes = express.Router();

routes.post('/register',register)
routes.post('/verify',verify)
routes.post('/reverify',reVerify);
routes.post('/login',login)
routes.post('/logout',isAuthenticated,logout)
routes.post('/forgotpassword',forgotPassword)
routes.post('/verifyotp/:email',verifyOtp); 
routes.post('/changepassword/:email',changePassword)
routes.get('/allusers',isAuthenticated,isAdmin,allUser);
routes.get('/getuser/:userId',getUserById);
routes.put('/updateprofile/:id',isAuthenticated,singleUpload,updateUser)



export default routes;