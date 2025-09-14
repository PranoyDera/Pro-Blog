import dbUser from '../model/userSchema.js'
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import token from '../database/token.js'
import jwt from 'jsonwebtoken';



dotenv.config();

export const signupUser = async (req, res) => {

  const { email, username, password } = req.body;
  
  if (!email || !username || !password) {
      return res.status(400).json({ msg: "All fields are required!" });
  }

  try {
      const hashedPassword=await(bcrypt.hash(password,10))
      const newUser = new dbUser({ email, username, password:hashedPassword });
      await newUser.save();
      return res.status(200).json({ msg: "Signup Successful" });
  } catch (error) {
      return res.status(500).json({ msg: "Signup error", error: error.message });
  }
};

export const loginUser=async (request,response)=>{
   let user=await dbUser.findOne({username:request.body.username});
   if(!user){
    return response.status(400).json({msg:"Username doesnot match"});
   }
   try{
     let match=await bcrypt.compare(request.body.password,user.password);

     if(match){
       const accessToken=jwt.sign(user.toJSON(),process.env.ACCESS_SECRET_KEY,{expiresIn:"15m"})
       const refreshToken=jwt.sign(user.toJSON(),process.env.REFRESH_SECRET_KEY)
       try {
        const newToken = new token({ token: refreshToken });
        await newToken.save();
    } catch (err) {
        console.error("❌ Error saving token:", err);
    }
    
       return response.status(200).json({accessToken:accessToken,refreshToken:refreshToken,username:user.username,email:user.email})
     }
     else{
        response.status(400).json({msg:"Password doesnot match"});
     }
   }
   catch(error){
     return response.status(500).json({msg:"error while login in user"});
   }
}

