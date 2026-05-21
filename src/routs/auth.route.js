const express = require('express');
const authController = require('../controllers/auth.controllers');
const authMiddleware = require('../middlewares/auth.middleware');

const routes = express.Router();

routes.post('/register', authController.Register);
routes.post('/login', authController.Login);
routes.post('/logout', authController.Logout);
routes.get('/me', authMiddleware, authController.me);

module.exports = routes;
