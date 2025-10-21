import { Blogs } from "../../models/blogs.js";
import mongoose from 'mongoose';

export const updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, desc, author } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog ID"
            });
        }

    if (!title && !desc && !author) {
            return res.status(400).json({
                success: false,
                message: "At least one field (title, desc, or author) is required to update"
            });
        }

        const updatedBlog = await Blogs.findByIdAndUpdate(
            id,
            { title, desc, author },
            { new: true, runValidators: true }
        );

    if (!updatedBlog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        return res.json({
            success: true,
            message: "Blog updated successfully",
            data: updatedBlog
        });

    } catch (error) {
        console.error("Update blog error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};