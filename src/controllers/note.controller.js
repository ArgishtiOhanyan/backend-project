const noteService = require('../services/note.service');

const getAll = async (req, res, next) => {
    try {
        const userId = req.user.id;
        
        const tag = req.query.tag; 

        const notes = await noteService.getAllNotes(userId, tag);
        res.status(200).json(notes);
    } catch (error) {
        next(error); 
    }
};

const create = async (req, res, next) => {
    try {
        const userId = req.user.id;
        
        const { title, text, tags } = req.body;

        const newNote = await noteService.createNote(userId, title, text, tags);
        res.status(201).json(newNote);
    } catch (error) {
        next(error);
    }
};

const getOne = async (req, res, next) => {
    try {
        const userId = req.user.id;
        
        const noteId = req.params.id; 

        const note = await noteService.getNoteById(noteId, userId);
        res.status(200).json(note);
    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const noteId = req.params.id;
        const updateData = req.body; 
        const updatedNote = await noteService.updateNote(noteId, userId, updateData);
        res.status(200).json(updatedNote);
    } catch (error) {
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const noteId = req.params.id;

        await noteService.deleteNote(noteId, userId);
        
        res.status(200).json({ message: 'Note deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAll,
    create,
    getOne,
    update,
    remove
};