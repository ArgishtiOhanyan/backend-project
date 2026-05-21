const bookModel = require('../models/book.model');
const newid = require('../utils/id');
const AppError = require('../utils/AppErrors');

async function getBooks(userId, status) {
    return await bookModel.findByOwner(userId, status);
}

async function createBook(userId, title, author, status = 'unread') {
    const bookId = newid.generateId('b');

    const newBook = {
        id: bookId,
        ownerId: userId,
        title: title,
        author: author,
        status: status,  
        createdAt: new Date().toISOString()
    };

    return await bookModel.create(newBook);
}

async function getBookById(bookId, userId) {
    const book = await bookModel.findById(bookId);

    if (!book) {
        throw new AppError('Book not found', 404);
    }

    if (book.ownerId !== userId) {
        throw new AppError('Access denied. This is not your book.', 403);
    }

    return book;
}

async function updateBook(bookId, userId, updateData) {
    const oldBook = await getBookById(bookId, userId);

    const updatedBook = {
        ...oldBook,
        ...updateData,
        updatedAt: new Date().toISOString()
    };

    return await bookModel.update(bookId, updatedBook);
}

async function deleteBook(bookId, userId) {
    await getBookById(bookId, userId);

    return await bookModel.remove(bookId);
}

module.exports = {
    getBooks,
    createBook,
    getBookById,
    updateBook,
    deleteBook
};