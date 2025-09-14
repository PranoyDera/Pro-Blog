import express from 'express';
import { signupUser, loginUser } from '../controller/user-controller.js';
import { uploadImage } from '../controller/imageController.js';
import upload from '../utils/upload.js';
import axios from 'axios';
import { createPost,getAllPost,getPost,updatePost,deletePost, } from '../controller/post-controller.js';
import { authenticateToken } from '../controller/jwt-controller.js';
import {newComment} from '../controller/comment-controller.js';

const router = express.Router();

router.post('/signup', signupUser);


router.post('/login', loginUser);

router.post('/file/upload', upload.single('file'), uploadImage);

router.get('/file/:filename', async (req, res) => {
    const { filename } = req.params; 
    const cloudinaryUrl = `https://res.cloudinary.com/dkopmalbo/image/upload/v1742478718/blog-photos/${filename}`;
  
    try {
      const response = await axios.get(cloudinaryUrl, { responseType: 'arraybuffer' });
      res.setHeader('Content-Type', 'image/jpeg'); 
      res.send(response.data);
    } catch (error) {
      res.status(404).json({ msg: 'Image not found or an error occurred.' });
    }
  });

router.post('/create',authenticateToken, createPost);
router.get('/posts',authenticateToken, getAllPost);
router.get('/post/:id',authenticateToken,getPost);
router.put('/post/:id', authenticateToken, updatePost);
router.delete('/delete/:id',authenticateToken,deletePost);
router.post('/comments/new',authenticateToken,newComment)

export default router;

