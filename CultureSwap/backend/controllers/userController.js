/**
 * userController.js
 * Handles CRUD operations for User entities. 
 * 
 * Author: Gurshiv Singh Dabb
 */

import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import bcrypt from 'bcrypt';
import { generateAccessToken } from '../middleware/auth.js';

import { BCRYPT_SALT_ROUNDS, HTTP_STATUS } from '../config/constants.js';

// GET all users
export const getUsers = async (req, res) => {
    const users = await User.find().select('-password'); // exclude passwords

    res.json(users);
};

// GET users by ID -- access profile
export const getUser = async (req, res) => {
    const user = await User.findById(req.params.id).select('-password'); // exclude password

    if (!user) {
        throw new AppError('User not found', HTTP_STATUS.NOT_FOUND);
    }

    res.json(user);
};

// POST create users -- register
export const createUser = async (req, res) => {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
        throw new AppError('All fields are required', HTTP_STATUS.BAD_REQUEST);
    }

    // Check for existing user
    const existingUserEmail = await User.findOne({ email });

    if (existingUserEmail) {
        throw new AppError('Email already in use', HTTP_STATUS.CONFLICT);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });

    // Respond with created user (excluding password)
    res.status(HTTP_STATUS.CREATED).json({
        message: 'User created successfully',
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt
        }
    });
};

// POST login users -- authenticate
export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    // Validation
    if (!email) {
        throw new AppError('Email is required', HTTP_STATUS.BAD_REQUEST);
    }

    if (!password) {
        throw new AppError('Password is required', HTTP_STATUS.BAD_REQUEST);
    }

    // Find user by email
    const user = await User.findOne({ email }).select('+password'); // include password for comparison
    if (!user) {
        throw new AppError('Invalid credentials', HTTP_STATUS.UNAUTHORIZED);
    }

    // Compare password
    const isPassValid = await bcrypt.compare(password, user.password);
    if (!isPassValid) {
        throw new AppError('Invalid credentials', HTTP_STATUS.UNAUTHORIZED);
    }

    // Generate JWT
    const accessToken = generateAccessToken(user);

    // Successful login
    res.json({
        message: 'Login successful',
        accessToken: accessToken,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email
        }
    });
};

// PUT update user -- update profile
export const updateUser = async (req, res) => {
    const { password, ...safebody } = req.body; // ignore password updates [ for now ]

    if (req.params.id.toString() !== req.user._id.toString()) {
        throw new AppError('Access Denied', HTTP_STATUS.FORBIDDEN);
    }

    const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        safebody,
        { new: true, runValidators: true }
    ).select('-password'); // exclude password from returned document

    if (!updatedUser) {
        throw new AppError('User not found', HTTP_STATUS.NOT_FOUND);
    }

    res.json(updatedUser);
};

// DELETE user
export const deleteUser = async (req, res) => {
    if (req.params.id.toString() !== req.user._id.toString()) {
        throw new AppError('Access Denied', HTTP_STATUS.FORBIDDEN);
    }

    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
        throw new AppError('User not found', HTTP_STATUS.NOT_FOUND);
    }

    res.json({ message: 'User Deleted Successfully' });
};