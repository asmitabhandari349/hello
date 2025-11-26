import express from 'express'
import connectDb from './config/db.js'
import User from './models/User.js'
import userRoutes from './routes/userRoute.js'
import authRoute from './routes/authRoute.js'
import productRoute from'./routes/productRoute.js'

const app=express()
app.use(express.json())
connectDb()
User()





app.use('/locate',authRoute)
app.use('/path',productRoute)
app.use('/wow',userRoutes)


app.listen(4000,()=>{
    console.log("Port Started Successfully")
})