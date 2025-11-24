import User from "../models/User.js";

const sanitizeUser = (user) => {
    const { password, ...rest } = user.toObject();
    return rest;
};

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password"); // another way: exclude password
        res.json(users);
    } catch (err) {
        next(err);
    }
};

export const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    } catch (err) {
        next(err);
    }
};
