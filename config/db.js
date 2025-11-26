import mongoose from "mongoose";


const connectDb=async()=>{
    try{
        await mongoose.connect('mongodb+srv://asmitabhandari349:asmita123@cluster0.oodvnew.mongodb.net/?appName=Cluster0')
        console.log('Database connected successfully');
    }
    catch(error){
        console.log('Connection Failed');

    }
    

}
const sum=()=>{
    console.log("Hello sum");
}
export {sum}
export default connectDb //to export in another file