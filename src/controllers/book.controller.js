const bookService = require('../services/book.service');

const get = async (req, res, next) => {
    try {
        const userId = req.user.id; 
        const status = req.query.status; 

        const books = await bookService.getBooks(userId, status);
        res.status(200).json(books);
    } catch (error) {
        next(error);
    }
};

const create = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { title, author, status } = req.body;

        const newBook = await bookService.createBook(userId, title, author, status);
        res.status(201).json(newBook);
    } catch (error) {
        next(error);
    }
};

const getOne = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const bookId = req.params.id; 

        const book = await bookService.getBookById(bookId, userId);
        res.status(200).json(book);
    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const bookId = req.params.id;
        const updateData = req.body;

        const updatedBook = await bookService.updateBook(bookId, userId, updateData);
        res.status(200).json(updatedBook);
    } catch (error) {
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const bookId = req.params.id;

        await bookService.deleteBook(bookId, userId);
        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    get,
    create,
    getOne,
    update,
    remove
};