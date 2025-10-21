import mongoose from 'mongoose'

const blogSchema= new  mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    desc:{
        type:String,
        required:true
    },
    date:{
        type:Date,
        default:Date.now
    },
    author:{
        type:String,
        required:true
    }
})

export const Blogs=mongoose.model('Blogs',blogSchema)

