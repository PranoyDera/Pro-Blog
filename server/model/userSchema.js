import mongoose from 'mongoose';


const userSchema=mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    username:{
        type:String,
        required:true,

    },
    password:{
        type:String,
        required:true
    }
})

const dbUser=mongoose.model('user',userSchema);
export default dbUser;