/**
 * notFound.js
 * Middleware that creates 404 error and pass it to the error lane
 * 
 * Author: Gurshiv Singh Dabb
 */

import AppError from '../utils/AppError.js'
import { HTTP_STATUS } from '../config/constants.js';

export function notFound(req, res, next) {
    const appError = new AppError(`Route not found: ${req.method} ${req.originalUrl}`, HTTP_STATUS.NOT_FOUND);
    next(appError);
}