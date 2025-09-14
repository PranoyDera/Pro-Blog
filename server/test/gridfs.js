import mongoose from 'mongoose';
import { GridFSBucket } from 'mongodb';
import fs from 'fs';

const mongoURI = `mongodb+srv://pranoydera:P4pranoy%40123@pro-blog.wdxt6.mongodb.net/Pro-Blog?retryWrites=true&w=majority&appName=Pro-Blog`

// Connect to MongoDB
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Function to upload a file to GridFS
export const uploadToGridFS = (filePath, fileName) => {
    const conn = mongoose.connection;
    conn.once('open', () => {
        const bucket = new GridFSBucket(conn.db, { bucketName: 'photos' });
        const uploadStream = bucket.openUploadStream(fileName);

        fs.createReadStream(filePath)
            .pipe(uploadStream)
            .on('finish', () => {
                console.log('✅ File Uploaded to GridFS');
            })
            .on('error', (err) => {
                console.error('❌ Upload Error:', err.message);
            });
    });
};

// Function to download a file from GridFS
export const downloadFromGridFS = (fileId, destinationPath) => {
    const conn = mongoose.connection;
    conn.once('open', () => {
        const bucket = new GridFSBucket(conn.db, { bucketName: 'photos' });
        const downloadStream = bucket.openDownloadStream(fileId);

        const writeStream = fs.createWriteStream(destinationPath);
        downloadStream
            .pipe(writeStream)
            .on('finish', () => {
                console.log('✅ File Downloaded from GridFS');
            })
            .on('error', (err) => {
                console.error('❌ Download Error:', err.message);
            });
    });
};
