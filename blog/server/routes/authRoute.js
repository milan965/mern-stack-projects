import express from 'express'

import { login, register } from '../controllers/UserController.js';

import imageUpload from '../middleware/fileupload.js';

const routes = express.Router();

routes.post('/register',imageUpload,register) 
routes.post('/login',login) 

export default routes;