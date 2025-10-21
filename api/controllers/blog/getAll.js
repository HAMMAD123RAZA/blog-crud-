import { Blogs } from "../../models/blogs.js";

export const getBlogs=async (req,res)=>{
    try {
        const blogs = await Blogs.find();
        if(!blogs){
            return res.status(404).json({
                success:false,
                message:"Blog not found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"Blog found",
            data:blogs
        })
    } catch (error) {
        console.log('err here:',error)
        return res.status(500).json({success:false,message:"Internal Server Err"})
    }
}
