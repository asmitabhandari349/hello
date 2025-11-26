import express from 'express'
import { create,deleteProduct,find,update, updateByName } from '../controller/productController.js'


const router=express.Router()
router.post('/create',create)
router.get('/get',find)
router.put('/update/:id',update)
router.delete('/delete/:id',deleteProduct)
router.put('/updatebyname/:name',updateByName)
export default router