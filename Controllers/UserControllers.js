const User = require("../Model/UserModel");

// Get all users
const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        
        return res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (err) {
        console.error("Error fetching users:", err);
        return res.status(500).json({
            success: false,
            message: "Error fetching users",
            error: err.message
        });
    }
};

// Add new user
const addUsers = async (req, res, next) => {
    try {
        const { name, email, age, address } = req.body;

        // Validation
        if (!name || !email || !age || !address) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields: name, email, age, and address"
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User with this email already exists"
            });
        }

        const user = new User({ name, email, age, address });
        await user.save();

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user
        });
    } catch (err) {
        console.error("Error adding user:", err);
        
        // Handle validation errors
        if (err.name === "ValidationError") {
            const messages = Object.values(err.errors).map(e => e.message);
            return res.status(400).json({
                success: false,
                message: "Validation error",
                errors: messages
            });
        }

        return res.status(500).json({
            success: false,
            message: "Error adding user",
            error: err.message
        });
    }
};

// Get user by ID
const getById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: user
        });
    } catch (err) {
        console.error("Error fetching user:", err);
        
        // Handle invalid ObjectId
        if (err.kind === "ObjectId") {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Error fetching user",
            error: err.message
        });
    }
};

// Update user
const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, email, age, address } = req.body;

        // Check if user exists
        let user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Check if email is being changed and if it already exists
        if (email && email !== user.email) {
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: "Email already in use"
                });
            }
        }

        // Update user
        user = await User.findByIdAndUpdate(
            id,
            { name, email, age, address },
            { new: true, runValidators: true }
        );

        return res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        });
    } catch (err) {
        console.error("Error updating user:", err);
        
        // Handle validation errors
        if (err.name === "ValidationError") {
            const messages = Object.values(err.errors).map(e => e.message);
            return res.status(400).json({
                success: false,
                message: "Validation error",
                errors: messages
            });
        }

        // Handle invalid ObjectId
        if (err.kind === "ObjectId") {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Error updating user",
            error: err.message
        });
    }
};

// Delete user
const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: user
        });
    } catch (err) {
        console.error("Error deleting user:", err);
        
        // Handle invalid ObjectId
        if (err.kind === "ObjectId") {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Error deleting user",
            error: err.message
        });
    }
};

module.exports = {
    getAllUsers,
    addUsers,
    getById,
    updateUser,
    deleteUser
};