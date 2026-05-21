const express = require('express');

const authRoutes = require('./routs/auth.route');
const noteRoutes = require('./routs/note.route');
const bookRoutes = require('./routs/book.route');
const habitRoutes = require('./routs/habit.route');

const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/habits', habitRoutes);

app.use(errorMiddleware);

module.exports = app;