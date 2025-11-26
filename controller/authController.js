import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'






// to register

export const register=async(req,res)=>{
    try{

        const{fullname,email,password}=req.body



        if(!email||!password||!fullname){
            return res.status(400).json({
                message:"some fields are missing",
            })
        }


      const userExist= await  User.find({email:email})
      if(userExist[0]){
        return res.status(400).json({
            message:"User already exist"
        })
      }
       
     const hashPassword= bcrypt.hashSync(password,9)
       
     const data=await User.create({
        fullname,
        email,
        password:hashPassword
     })
      

      return res.status(200).json({
        message:"User Created successfully",
        data:data
      })



    }catch(error){
        console.log(error.message)
        res.status(500).json({
            message:'error to register user',
            error:error.message
        })
    }
}


// login

    export const login=async(req,res)=>{
try{
    const{email,password}=req.body

    const userExist= await User.find({email})

//compare info with store info
    if(!userExist[0]){

        return res.status(400).json({
            message:"user doesnt exist to login"
        })
    }
    //  to compare password to hashpassword

   const isPasswordMatched= bcrypt.compareSync(password, userExist[0].password)




//compare password with store password
  if (!isPasswordMatched){
    return res.status(400).json({
        message:"password doesnt match"
    })
  }


// token
  const payload={
    email:userExist[0].email,
    phone:userExist[0].phone,
    fullname:userExist[0].fullname
  }
  const token=jwt.sign(payload,"thisissecretpassword")
  

  res.cookie('authToken',token)
  return res.status(200).json({
    message:"logged in successfully",
    data:payload, 
    token
  })



  return res.status(200).json({
    message:"Logged in successfully",
    data:userExist[0]
  })








}catch(error){
     console.log(error.message)
        res.status(500).json({
            message:'error to register user',
            error:error.message
        })
    }



}









