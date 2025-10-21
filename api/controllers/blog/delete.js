import { Blogs } from "../../models/blogs.js";
import mongoose from 'mongoose';

export const deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog ID"
            });
        }
        
        const deletedBlog = await Blogs.findByIdAndDelete(id);
        
        if (!deletedBlog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        return res.json({
            success: true,
            message: "Blog deleted successfully",
            data: deletedBlog
        });

    } catch (error) {
        console.error("Delete blog error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

