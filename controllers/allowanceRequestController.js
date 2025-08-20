import AllowanceRequest from "../models/AllowanceRequestModel.js";
import User from "../models/userModel.js";
import { transporter } from "../config/NodeMailer.js";

// ✅ Create a new allowance request + send email to HR
export const createRequest = async (req, res) => {
  try {
    const { userId, amount, description } = req.body;

    // check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // create allowance request
    const request = new AllowanceRequest({
      user: userId,
      amount,
      description
    });

    await request.save();

   
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: "dr1332616@gmail.com",
      subject: `New Allowance Request from ${user.name}`,
      text: `
        A new allowance request has been submitted.
        
        Employee: ${user.name} (${user.department})
        Amount: ₹${amount}
        Description: ${description || "N/A"}
        Date: ${request.date.toDateString()}
        Status: ${request.status}
      `
    };

    await transporter.sendMail(mailOptions);

    res.status(201).json({ message: "Allowance request created & email sent", request });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get all allowance requests
export const getRequests = async (req, res) => {
  try {
    const requests = await AllowanceRequest.find()
      .populate("user", "name email department"); // join user info

    res.status(200).json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Update request status (Approved / Rejected) + notify employee
export const updateRequestStatus = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const request = await AllowanceRequest.findById(requestId).populate("user", "name email department");
    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.status = status;
    await request.save();

    // ✅ Notify employee about status change
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: request.user.email,
      subject: `Your Allowance Request has been ${status}`,
      text: `
        Hello ${request.user.name},

        Your allowance request has been ${status}.

        Amount: ₹${request.amount}
        Description: ${request.description || "N/A"}
        Date: ${request.date.toDateString()}
        Status: ${request.status}

        Regards,
        HR Team
      `
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: "Status updated & email sent", request });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Delete an allowance request
export const deleteRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const request = await AllowanceRequest.findByIdAndDelete(requestId);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.status(200).json({ message: "Request deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
