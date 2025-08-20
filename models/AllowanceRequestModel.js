import mongoose from "mongoose";

const allowanceRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId, // reference to User
    ref: "User",
    required: true
  },
  amount: {
    type: Number,
    required: true // must provide amount
  },
  description: {
    type: String,
    trim: true
  },
  date: {
    type: Date,
    default: Date.now // auto set current date
  },
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"], // only these values allowed
    default: "Pending"
  }
}, { timestamps: true });

const AllowanceRequest = mongoose.model("AllowanceRequest", allowanceRequestSchema);

export default AllowanceRequest;
