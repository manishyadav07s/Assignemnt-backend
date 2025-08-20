import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true, 
    unique: true,   
    lowercase: true 
  },
  department: {
    type: String,
    enum: ["Finance", "HR", "Engineering", "Marketing", "Sales"], 
    required: true
  }
}, { timestamps: true }); 

const User = mongoose.model("User", userSchema);

export default User;