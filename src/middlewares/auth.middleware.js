const tokenUtils = require('../utils/token');
const env = require('../config/env');
const AppError = require('../utils/AppErrors');

function authMiddleware(req, res, next) {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('bearer ')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies[env.COOKIE_NAME]) {
        token = req.cookies[env.COOKIE_NAME];
    }

    if (!token) {
        return next(new AppError('You are not logged in!', 401));
    }

    const decoded = tokenUtils.verifytoken(token);

    if (!decoded) {
        return next(new AppError('Invalid or expired token', 401));
    }

    req.user = decoded;
    next();
}

module.exports = authMiddleware;
