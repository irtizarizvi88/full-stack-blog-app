const blog = require('../models/blog');
const Blog = require('../models/blog');

const createBlog = async(req,res) => {
    try {
        const {title, content} = req.body;

        const authorID = req.user.id;

        const newBlog = new Blog({
            title,
            content,
            author: authorID
        })

        await newBlog.save();

        res.status(201).json({message: "Blog created successfully", blog: newBlog})
    } catch (error) {
        res.status(500).json({message: "Error creating blog", error: error.message})
    }
}

const getAllBlogs = async(req, res) => {
    try {
        const blogs = await blog.find()
        .populate('author', 'name email')
        .sort({createdAt: -1});
        
        res.status(200).json(blogs);
    }  catch (error) {
        res.status(500).json({
            message: "Error fetching blogs",
            error: error.message
        })
    }

};



module.exports = {createBlog, getAllBlogs}