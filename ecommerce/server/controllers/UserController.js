import { User } from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { verifyEmail } from "../emailVerify/verifyEmail.js";
import { Session } from "../models/sessionModel.js";
import { sendOtpMail } from "../emailVerify/sendOtpMail.js";
import cloudinary from '../utils/cloudinary.js'
import getDataUri from "../utils/dataUri.js"


export const register = async(req,res) => {
    try{
        const {firstName, lastName, email, password} = req.body;
        if(!firstName || !lastName || !email || !password){
            return res.status(400).send({
                success : false,
                message : "All fields is required"
            })
        }
        const user=await User.findOne({email : email});
        if(user){
            return res.status(400).send({
                success : false,
                message : "user already exists"
            })
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password : hashedPassword 
        })
        const token = jwt.sign({id:newUser._id},process.env.SECRET_KEY,{expiresIn:'1hr'})
        verifyEmail(token,email) //send email verifyEmail.js file
        newUser.token = token;
        await newUser.save();
        return res.status(200).send({
            success:true,
            message : 'user registered successfully',
            user:newUser
        })
    }catch(err){
        return res.status(500).send({
            success : false,
            message : err.message
        })
    }
}

export const verify = async(req,res) => {
    try{
        const auth = req.headers.authorization
        if(!auth){
            return res.status(400).send({
                message:false,
                message : "Authorization token is missing or invalid"
            })
        }
        const token = auth.split(" ")[1]  
        let decode
        try{
            decode = jwt.verify(token,process.env.SECRET_KEY)
        }catch(err){
            if(err.name == "TokenExpiredError"){
                return res.status(400).send({
                    success : false,
                    message : 'The registration token has expired'
                })
            }
            return res.status(400).send({
                success:false,
                message : 'Token verification failed'
            })
        }
        const user = await User.findById(decode.id);
        if(!user){
            return res.status(400).send({
                success:false,
                message:'user not found'
            })
        }
        user.token = null;
        user.isVerified = true;
        await user.save();
        return res.status(200).send({
            success:true,
            message : 'Email Verified successfully'
        })
    }catch(err){
        return res.status(500).send({
            success:false,
            message : err.message
        })
    }
}

export const reVerify = async(req,res) => {
    try{
        const {email} = req.body;
        let user = await User.findOne({email : email});
        if(!user){
            return res.status(200).send({
                success : false,
                message : 'User not found'
            })
        }
        const token = jwt.sign({id:user._id},process.env.SECRET_KEY,{expiresIn:'1hr'})
        verifyEmail(token,email) //send email verifyEmail.js file
        user.token = token;
        await user.save();
        return res.status(200).send({
             success : true,
             message : 'Verification email sent again successfully',
             token : user.token
        })
    }catch(err){
         return res.status(500).send({
            success:false,
            message : err.message
        })
    }
}


export const login = async(req,res) => {
    try{
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).send({
                success : false,
                message : 'All fields are required'
            })
        }
        const existingUser = await User.findOne({email : email});
        if(!existingUser){
            return res.status(400).send({
                success : false,
                message : 'User not exists'
            })
        }
        //compare to hashpassword
        const isPassword = await bcrypt.compare(password,existingUser.password);
        if(!isPassword){
            return res.status(400).send({
                success : false,
                message : 'Invalid credentials'
            })
        }

        if(existingUser.isVerified === false){
            return res.status(400).send({
                success : false,
                message : 'Verify your account than login'
            })
        }
        const accessToken = jwt.sign({id:existingUser._id},process.env.SECRET_KEY,{expiresIn:'10d'});
        const refreshToken = jwt.sign({id:existingUser._id},process.env.SECRET_KEY,{expiresIn:'30d'});
        existingUser.isLoggedIn = true
        await existingUser.save();

        //check existing session and delete it
        const existSession = await Session.findOne({userId:existingUser._id});

        if(existSession){
            await Session.deleteOne({userId:existingUser._id});
        }

        //create a new session
        await Session.create({userId:existingUser._id});
        return res.status(200).send({
            success:true,
            message : `welcome back ${existingUser.firstName}`,
            user:existingUser,
            accessToken,
            refreshToken
        })

    }catch(err){
         return res.status(500).send({
            success:false,
            message : err.message
        })
    }
}

export const logout = async(req,res) => {
    try{
        const userId = req.id
        await Session.deleteMany({userId:userId});
        await User.findByIdAndUpdate(userId,{
            isLoggedIn:false
        })
        return res.status(200).send({
            success:true,
            message:'User logout successfully'
        })
    }catch(err){
        return res.status(500).send({
            success:false,
            message:err.message
        })
    }
}

export const forgotPassword = async(req,res) => {
    try{
        const {email} = req.body;
        const user = await User.findOne({email : email});
        if(!user){
            return res.status(400).send({
                success:false,
                message:"User not found" 
            })
        }

        //create otp
        const otp = Math.floor(100000 + Math.random()*900000).toString();
        const otpExpiry = new Date(Date.now()+10*60*1000) // 10 min otp 
        user.otp = otp;
        user.otpExpiry = otpExpiry;
        await user.save();
        await sendOtpMail(otp,email);
        return res.status(200).send({
            success:true,
            message:"Otp sent to email successfully"
        })
    }catch(err){
        return res.status(500).send({
            success:false,
            message:err.message
        })
    }
}

export const verifyOtp = async(req,res) => {
    try{
        const {otp} = req.body;
        const email = req.params.email
        if(!otp){
            return res.status(400).send({
                success:false,
                message:"Otp is required"
            })
        }
        const user = await User.findOne({email : email});
        if(!user){
            return res.status(400).send({
                success:false,
                message:"User not found"
            })
        }
        if(!user.otp || !user.otpExpiry){
            return res.status(400).send({
                success:false,
                message:"Otp is not generated or already verified"
            })
        }
        if(user.otpExpiry < new Date()){
            return res.status(400).send({
                success:false,
                message:"Otp is expired please request a new one"
            })
        }
        if(otp !== user.otp){
            return res.status(400).send({
                success:false,
                message:"Otp is invalid"
            })
        }
        user.otp = null;
        user.otpExpiry = null;
        await user.save();
        return res.status(200).send({
            success:true,
            message:'Otp verified successfully'
        })
    }catch(err){
        return res.status(500).send({
            success:false,
            message:err.message
        })
    }
}

export const changePassword = async(req,res) => {
    try{
        const {newPassword,confirmPassword} = req.body;
        const {email} = req.params;
        const user = await User.findOne({email : email});  
        if(!user){
            return res.status(400).send({
                success:false,
                message:"User not found"
            })
        }
        if(!newPassword || !confirmPassword){
            return res.status(400).send({
                success:false,
                message:"All field is required"
            })
        }
        if(newPassword != confirmPassword){
            return res.status(400).send({
                success:false,
                message:"Password do not match"
            })
        }
        const hashedPassword = await bcrypt.hash(newPassword,10);
        user.password = hashedPassword;
        await user.save();
        return res.status(200).send({
            success:false,
            message:"Password changed successfully"
        })
    }catch(err){
        return res.status(500).send({
            success:false,
            message:err.message
        })
    }
}

export const allUser = async(req,res) => {
    try{
        const users = await User.find({});
         return res.status(200).send({
            success:true,
            users
        })
    }catch(err){
         return res.status(500).send({
            success:false,
            message:err.message
        })
    }
}

export const getUserById = async(req,res) => {
    try{
        const {userId} = req.params;
        const user = await User.findById(userId).select("-password -otp -otpExpiry -token")
        if(!user){
            return res.status(400).send({
                success:false,
                message:"User not found"
            })
        }
        return res.status(200).send({
            success:true,
            user
        })
    }catch(err){
        return res.status(500).send({
            success:false,
            message:err.message
        })
    }
}

export const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const loggedInUser = req.user;

    // Authorization check
    if (loggedInUser.id !== userId && loggedInUser.role !== "admin") {
      return res.status(403).send({
        success: false,
        message: "Not authorized",
      });
    }

    const {firstName,lastName,address,city,zipcode,phoneNo,role} = req.body;

    //existing user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    let updatedData = {firstName,lastName,address,city,zipcode,phoneNo,role};

    

    // user new image uploaded
    let updatedUser;
    if (req.file) {
        const  fileUri = getDataUri(req.file);

      //Delete old image from Cloudinary
      if (user.publicId) {
        await cloudinary.uploader.destroy(user.publicId);
      }

      //new image upload
      const result = await cloudinary.uploader.upload(fileUri,{
        folder:'users'
      });

      updatedData.publicId = result.public_id;
      updatedData.profilePic = result.secure_url;

       // update user
        updatedUser = await User.findByIdAndUpdate(
        userId,
        updatedData,
        { new: true, runValidators: true }
        );
    }else{
         // update user
        updatedUser = await User.findByIdAndUpdate(
        userId,
        updatedData,
        { new: true, runValidators: true }
        );
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: updatedUser,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};