/**
 * AppError.js
 * Custom error class for handling application errors
 * 
 * Author: Gurshiv Singh Dabb
 */

class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.name = 'AppError';
        this.statusCode = statusCode;
    }
}

export default AppError;