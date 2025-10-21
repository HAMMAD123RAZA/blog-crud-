import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'
import { register } from './controllers/auth/register.js'
import { login } from './controllers/auth/login.js'
import { connectDB } from './config/db.js'
import { addBlog } from './controllers/blog/add.js'
import { getBlogs } from './controllers/blog/getAll.js'
import { getBlog } from './controllers/blog/getOne.js'
import { updateBlog } from './controllers/blog/update.js'
import { deleteBlog } from './controllers/blog/delete.js'
import { authenticate } from './middleware/authMid.js'
import { adminOnly } from './middleware/role.js'


const app=express()
dotenv.config()
connectDB()
const port= 8000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static('public'))
app.listen(port,()=>console.log('server started',port))


app.get("/",(req,res)=>{
    res.send("hi welcome")
})

app.post("/register",register)
app.post("/login", login)


app.post("/blog/create", authenticate, adminOnly, addBlog)
app.get("/blog/getAll", getBlogs)
app.get("/blog/:id", getBlog)
app.put("/blog/:id", authenticate, adminOnly, updateBlog)
app.delete("/blog/:id",authenticate ,adminOnly ,deleteBlog)


