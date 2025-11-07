const express = require('express');
const router = express.Router();
const {createBlog, getAllBlogs} = require('../controllers/blogController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/create', verifyToken, createBlog);
router.get('/', getAllBlogs);

module.exports = router;