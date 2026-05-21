const AppError = require('../utils/AppErrors');

const errorMiddleware = (err, req, res, next) => {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            status: 'error',
            message: err.message
        });
    }

    console.error('wow error', err);
    return res.status(500).json({
        status: 'error',
        message: 'Internal Server Error'
    });
};

module.exports = errorMiddleware;