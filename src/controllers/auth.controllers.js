const authService = require('../services/auth-service');
const env = require('../config/env');

const Register = async (req, res, next) => {
    try {
        const { username, password } = req.body;
        const newUser = await authService.Register(username, password);
        res.status(201).json(newUser);
    } catch (error) {
        next(error);
    }
};

const Login = async (req, res, next) => {
    try {
        const { username, password } = req.body;
        const result = await authService.Login(username, password);

        res.cookie(env.COOKIE_NAME, result.token, {
            httpOnly: true,
            sameSite: 'lax',
            secure: false,
            maxAge: 24 * 60 * 60 * 1000,
        });

        res.status(200).json({
            user: result.user,
            token: result.token,
        });
    } catch (error) {
        next(error);
    }
};

const Logout = async (req, res, next) => {
    try {
        res.clearCookie(env.COOKIE_NAME);
        res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
        next(error);
    }
};

const me = (req, res, next) => {
    try {
        res.status(200).json({ user: req.user });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    Register,
    Login,
    Logout,
    me,
};
