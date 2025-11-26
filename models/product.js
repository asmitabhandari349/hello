import mongoose from "mongoose";
   const Product=mongoose.model('Product',new mongoose.Schema({



      name:{type:String,required:true},
      category:{type:String,required:true},
      // quantity:{type:Number,required:true},
      price:{type:Number,required:true},
      description:{type:String,required:true}
   },{
      timestamps:true
   }))

   export default Product;