import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: 'dkopmalbo',
  api_key: '786398797936253',
  api_secret: '2CNfzRupSzHEZV_oHgRYN6vu3zU',
});


const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'blog-photos', 
    allowed_formats: ['jpg', 'png','jpeg'], 
    public_id: (req, file) => `${Date.now()}-blog-${file.originalname}`,
  },
});

const upload = multer({ storage });

export default upload;
