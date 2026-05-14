const User = require('../models/user');
const generateToken = require('../../utils/generateTokens')



const registerUser = async (req, res) => {
    try {

        const { username, email, password, role } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exist" });

        }

        const user = await User.create({ username, email, password, role });

        if (user) {
            res.status(201).json({
                _id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            })

        } else {
            res.status(400).json({ message: "Invalid user data" })
        }
    } catch (error) {
        res.status(500).json({ message: error.message })
    };
};

// @desc Auth user/set token
//@route POST/api/users/auth

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            })
        } else {
            res.status(401).json({ message: "Invalid credentials" });

        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    registerUser,
    loginUser
};