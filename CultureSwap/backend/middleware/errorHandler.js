/**
 * errorHandler.js
 * Handler that receives every error and sends a clean JSON response
 * 
 * Author: Gurshiv Singh Dabb
 */

import { HTTP_STATUS } from '../config/constants.js';

export function errorHandler(err, req, res, next) {
    console.error(err);
    
    let statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
    let message = err.message || 'Internal Server Error';

    if (err.name === 'CastError') {
        statusCode = HTTP_STATUS.BAD_REQUEST;
        message = `Invalid ID format. Failed field: ${err.path}`;
    } else if (err.name === 'ValidationError') {
        statusCode = HTTP_STATUS.BAD_REQUEST;
        message = err.message;
    } else if (err.code === 11000) {
        statusCode = HTTP_STATUS.CONFLICT;
        message = 'Duplicate value'
    }

    res.status(statusCode).json({ message });
}