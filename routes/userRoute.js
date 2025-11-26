import express from'express'
import { deleteUser, hello, postt, updateUser } from '../controller/userController.js'
  


const router=express.Router()
router.post('/post',postt)
router.get('/helloUser',hello)
router.put('/:id',updateUser)
router.delete('/:id',deleteUser)

export default router


