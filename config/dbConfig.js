import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();
const dbConnection = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI)
         console.log("Database connected successfully");
    }
    catch(error){
        console.log(`Error connecting to the database: ${error.message}`);
    }
}
export default dbConnection;