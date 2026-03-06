import express ,{Router} from 'express'
import { AddContact, deleteContact, getContact, getContactById, UpdateContact } from '../controller/contact.js'
import { AddUser, getUser } from '../controller/user.js'

const router:Router=express.Router()
router.post('/contact',AddContact)
router.get('/contacts',getContact)
router.get('/contact/:id',getContactById)
router.delete('/contact/:id',deleteContact)
router.put('/contact/:id',UpdateContact)
router.get('/user',getUser)
router.post('/user',AddUser)

export default router