/**
 * errorHandler.js
 * Handler that receives every error and sends a clean JSON response
 * 
 * Author: Gurshiv Singh Dabb
 */

import { HTTP_STATUS } from '../config/constants.js'

export function errorHandler(err, req, res, next) {
    console.error(err);
    const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
    const message = err.message || 'Internal Server Error';
    res.status(statusCode).json({message});
}