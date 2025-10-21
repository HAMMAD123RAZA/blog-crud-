import { Blogs } from "../../models/blogs.js";

export const getBlog=async (req,res)=>{
    const {id}=req.params
    try {
        const blog = await Blogs.findById(id);
        if(!blog){
            return res.status(404).json({
                success:false,
                message:"Blog not found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"Blog found",
            data:blog
        })
    } catch (error) {
        console.log('err here:',error)
        return res.status(500).json({success:false,message:"Internal Server Err"})
    }
}
