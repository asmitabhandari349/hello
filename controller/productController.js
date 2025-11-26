import Product from "../models/product.js";



export const create=async(req,res)=>{
try{
    const {name,category,price,description}=req.body
    const result=await Product.create({
name:name,
category:category,
price:price,
description:description

    })
    res.json({
        message:"product Added SuccessFully",
        data:result
    })




}catch(error){
      console.log("error occured to create user", error.message);
        res.status(400).json({
            message:"Failed to add",
            error:error.message
        })
}




}



export const find=async(req,res)=>{
    try{
        const result=await Product.find()


        res.status(200).json({
            message:"product found successfully",
            data:result
        })

    }catch(error){
        console.log("error occured", error.message);
        res.status(400).json({
            message:"Failed to add",
            error:error.message
        })

    }
}


// updating product by id

export const update=async (req,res)=>{
    try{
        const id=req.params.id
        const data=req.body
        const result=await Product.findByIdAndUpdate(id,data,{new:true})
        res.status(200).json({
            message:"Updated Successfully",
            update:result
        })
    }catch(error){
         console.log("error occured", error.message);
        res.status(400).json({
            message:"Unable to update",
            error:error.message
        })

    }
}
// updatebyname
export const updateByName=async(req,res)=>{
try{

    const{name}=req.body
    const result=await Product.findOneAndUpdate(name,{new:true})
    res.status(200).json({
        message:"updated by name",
        data:result
    })
}catch(error){
    console.log("error occured");

    res.status(400).json({
        message:"error!!",
        error:error.message


    })
}


}










// delete product by ID
export const deleteProduct=async(req,res)=>{
    try{
        const id=req.params.id
        const result=await Product.findByIdAndDelete(id)
        res.json({
            message:"Deleted Successfully"
        })
    }catch(error){
        console.log("error occured", error.message);
        res.status(400).json({
            message:"Unable to delete",
            error:error.message
        })

    }
}


// echo "# hello" >> README.md
// git init
// git add .
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/asmitabhandari349/hello.git
// git push -u origin main