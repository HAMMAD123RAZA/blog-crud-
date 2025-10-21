import { Blogs } from "../../models/blogs.js";

export const addBlog = async (req, res) => {
    try {
        const { title, desc, author } = req.body;

        if (!title || !desc || !author) {
            return res.status(400).json({
                success: false,
                message: "Title, description and author are required"
            });
        }

        const newBlog = await Blogs.create({
            title,
            desc,
            author
        });

        return res.status(201).json({
            success: true,
            message: "Blog created successfully",
            data: newBlog
        });

    } catch (error) {
        console.error("Add blog error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
