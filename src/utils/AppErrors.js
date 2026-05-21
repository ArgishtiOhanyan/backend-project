class AppError extends Error {
    constructor(message, status = 500) {
        super(message);
        this.name = 'AppError';
        this.statusCode = status;
        this.isOperational = true;
    }
}

module.exports = AppError