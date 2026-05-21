const noteModel = require('../models/note.model');
const newid = require('../utils/id');
const AppError = require('../utils/AppErrors');

async function getAllNotes(userId, tag) {
    return await noteModel.findByOwner(userId, tag);
}

async function createNote(userId, title, text, tags = []) {
    const noteId = newid.generateId('n');

    const newNote = {
        id: noteId,
        ownerId: userId,
        title,
        text,
        tags,
        createdAt: new Date().toISOString(),
    };

    return await noteModel.create(newNote);
}

async function getNoteById(noteId, userId) {
    const note = await noteModel.findById(noteId);

    if (!note) {
        throw new AppError('Note not found', 404);
    }

    if (note.ownerId !== userId) {
        throw new AppError('Access denied. This is not your note.', 403);
    }

    return note;
}

async function updateNote(noteId, userId, updateData) {
    const oldNote = await getNoteById(noteId, userId);

    const updatedNote = {
        ...oldNote,
        ...updateData,
        updatedAt: new Date().toISOString(),
    };

    return await noteModel.update(noteId, updatedNote);
}

async function deleteNote(noteId, userId) {
    await getNoteById(noteId, userId);
    return await noteModel.remove(noteId);
}

module.exports = {
    getAllNotes,
    createNote,
    getNoteById,
    updateNote,
    deleteNote,
};
