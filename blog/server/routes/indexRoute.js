import express from 'express'

const routes = express.Router();

import authRoute from './authRoute.js'

routes.use('/user',authRoute);

export default routes;