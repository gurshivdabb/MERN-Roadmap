/**
 * experienceController.js
 * Handles CRUD operations for Experience entities.
 * 
 * Author: Gurshiv Singh Dabb
 */

import Experience from "../models/Experience.js";
import AppError from "../utils/AppError.js";
import { HTTP_STATUS } from "../config/constants.js";

// GET all experiences
export const getExperiences = async (req, res) => {
    const exps = await Experience.find().populate('userID');

    res.json(exps);
};

// GET experience by ID
export const getExperience = async (req, res) => {
    const exp = await Experience.findById(req.params.id).populate('userID');

    if (!exp) {
        throw new AppError('Experience not found', HTTP_STATUS.NOT_FOUND);
    }

    res.json(exp);
};

// POST new experience
export const createExperience = async (req, res) => {
    const exp = await Experience.create({ ...req.body, userID: req.user._id });

    res.status(HTTP_STATUS.CREATED).json({
        message: 'Experience created',
        experience: exp
    });
};

// Update experience
export const updateExperience = async (req, res) => {
    // Check existence
    const exp = await Experience.findById(req.params.id);
    if (!exp) {
        throw new AppError('Experience not found', HTTP_STATUS.NOT_FOUND);
    }

    // Check ownership
    if (exp.userID.toString() !== req.user._id.toString()) {
        throw new AppError('Forbidden: Not your experience', HTTP_STATUS.FORBIDDEN);
    }

    const updatedExp = await Experience.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );

    if (!updatedExp) {
        throw new AppError('Experience not found', HTTP_STATUS.NOT_FOUND);
    }

    res.json(updatedExp);
};

// DELETE experience
export const deleteExperience = async (req, res) => {
    // Check existence
    const exp = await Experience.findById(req.params.id);
    if (!exp) {
        throw new AppError('Experience not found', HTTP_STATUS.NOT_FOUND);
    }
    
    // Check ownership
    if (exp.userID.toString() !== req.user._id.toString()) {
        throw new AppError('Forbidden: Not your experience', HTTP_STATUS.FORBIDDEN);
    }

    const deletedExp = await Experience.findByIdAndDelete(req.params.id);

    if (!deletedExp) {
        throw new AppError('Experience not found', HTTP_STATUS.NOT_FOUND);
    }
    res.json({ message: 'Experience Deleted Successfully' });
};

