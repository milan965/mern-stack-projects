
import User from "../models/UserModel.js";

import cloudinary from 'cloudinary'

import bcrypt from 'bcryptjs'

import jwt from 'jsonwebtoken';



export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      })
    }

    const user = await User.findOne({ email }).select('+password')

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      })
    }

    //Access Token
    const accessToken = jwt.sign({ id: user._id, role: user.role },process.env.TOKEN_SECRET,{ expiresIn: '15m' }
    )

    //Refresh Token
    const refreshToken = jwt.sign({ id: user._id },process.env.TOKEN_SECRET,
      { expiresIn: '7d' }
    )

    //store refresh token in database
    user.refreshToken = refreshToken
    await user.save()

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      accessToken,
      refreshToken,
    })
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    })
  }
}


export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    //validation
    if (!name || !email || !password || !req.file) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      })
    }

    //check existing user
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists',
      })
    }

    //upload image to cloudinary
    const imageUpload = await cloudinary.uploader.upload(req.file.path,
      { folder: 'blog/users',}
    )


     //hash password in controller
    const hashedPassword = await bcrypt.hash(password, 10)

    //create user
    const user = await User.create({
      name,
      email,
      password : hashedPassword,
      profile: {
        public_id: imageUpload.public_id,
        url: imageUpload.secure_url,
      },
    })

    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user,
    })
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}



