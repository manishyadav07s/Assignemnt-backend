import User from "../models/userModel.js";

// @desc Create a new user
// @route POST /api/users
export const createUser = async (req, res) => {
  try {
    const { name, email, department } = req.body;

    const user = new User({ name, email, department });
    await user.save();

    res.status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
};

// @desc Get all users
// @route GET /api/users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};
