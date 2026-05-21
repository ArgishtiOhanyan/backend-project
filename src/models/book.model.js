const fileDb = require('../utils/fileDB');

const FILE_NAME = 'books.json';

async function findByOwner(ownerId, status = null) {
    const books = await fileDb.readJson(FILE_NAME);
    
    let userBooks = books.filter(book => book.ownerId === ownerId);

    if (status) {
        userBooks = userBooks.filter(book => book.status === status);
    }

    return userBooks;
}

async function findById(id) {
    const books = await fileDb.readJson(FILE_NAME);
    return books.find(book => book.id === id) || null;
}

async function create(bookData) {
    const books = await fileDb.readJson(FILE_NAME);
    books.push(bookData);
    await fileDb.writeJson(FILE_NAME, books);
    return bookData;
}

async function update(id, updatedBook) {
    const books = await fileDb.readJson(FILE_NAME);
    const index = books.findIndex(book => book.id === id);
    
    if (index !== -1) {
        books[index] = updatedBook;
        await fileDb.writeJson(FILE_NAME, books);
        return updatedBook;
    }
    return null;
}

async function remove(id) {
    const books = await fileDb.readJson(FILE_NAME);
    const filteredBooks = books.filter(book => book.id !== id);
    await fileDb.writeJson(FILE_NAME, filteredBooks);
    return true;
}

module.exports = {
    findByOwner,
    findById,
    create,
    update,
    remove
};