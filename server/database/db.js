import mongoose from 'mongoose';

const connection = async (USERNAME,PASSWORD) => {
    const URL = `mongodb+srv://${USERNAME}:${PASSWORD}@pro-blog.wdxt6.mongodb.net/?retryWrites=true&w=majority&appName=Pro-Blog`;
    
    try {
        await mongoose.connect(URL);
        console.log("Database Connected");
    } catch (error) {
        console.error("Error in DB Connection:", error);
    }
};

export  {connection,mongoose}
