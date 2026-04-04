import { User } from "../models/Usermodel.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

const generateToken = (userId)=>{
    return jwt.sign({userId}, 'SECRET_KEY', {expiresIn:'7d'});
}

export const login = async(req,res)=>{
    try {
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({msg:"Please enter the credentials"});
        }

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({msg:"User doesn't exist"});
        }

        const matchedPassword = await bcrypt.compare(password, user.password);
        if(!matchedPassword){
            return res.status(400).json({msg:"please enter correct password"});
        }

        const token = generateToken(user._id);

        res.cookie("token",token,{httpOnly:true});

        res.json({msg:"Login successfull"},user);
        
    } catch (error) {
        res.status(500).json({msg:error.message});
    }
}

export const signup = async(req,res)=>{
    try {
        const {username, email, password} = req.body;

        if(!username || !email || !password){
            return res.status(400).json({message:"Please enter all the fields"});
        }

        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(400).json({msg:"User already present"});
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            username:username,
            email:email,
            password:hashedPassword
        })

        const token = generateToken(user._id);

        res.cookie('token',token,{httpOnly:true});

        res.json({msg:"SignUp successfull",user});
        
    } catch (error) {
        return res.status(500).json({msg:error.message})
    }
}

export const logout = (req,res)=>{
    res.clearCookie('token');
    res.json({msg:"Logout successfull"});
}