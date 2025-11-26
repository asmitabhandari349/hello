import User from "../models/User.js"

//POST
  
export const postt=async(req,res)=>{
    try{
        const email=req.body.email
        const fullname=req.body.fullname
        const password=req.body.password
       const result= await User.create({
            email:email,
            fullname:fullname,
            password:password,
            phone:'879368493'
        })
        res.json({
            message:"User Created Successfully",
            data:result
        })
    }catch(error){
        console.log("error occured to create user", error.message);
        res.status(400).json({
            message:"Failed to create",
            error:error.message
        })
    }
}

//GET
export  const hello=async(req,res)=>{
    try{
        const result= await User.find()
        res.status(200).json({
            message :"User found successfully ", 
            user:result
     } )
    }catch(error){
        console.log('error occured to find user',error.message);
        res.json({
            message:"error occured!!",
            error:error.message
        })
    }
}

// UPDATE
export const updateUser=async(req,res)=>{
    try{
        const id=req.params.id
        const data=req.body
        const result=await User.findByIdAndUpdate(id,data,{new:true})
        res.status(200).json({
            message:"Updated Successfully",
            update:result
        })
    }
    catch(error){
        console.log("Error OCCured while Updating");
        res.json({
            message:"error occured",
            error:error.message
        })
    }
    
}
// DELETE by id
export const deleteUser=async(req,res)=>{
    try{
        const userId=req.params.id
        const result=await User.findByIdAndDelete(userId) 
        res.json({
            message:"Deleted Successfully",
           
        })
    }catch(error){
        console.log('error occured',error.message);
        res.json({
            message:"Error Occured",
            error:error.message
        })
    }
}









