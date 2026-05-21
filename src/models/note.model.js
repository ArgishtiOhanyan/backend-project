const fileDb = require('../utils/fileDB');
const FILE_NAME = 'notes.json';

async function findByOwner(ownerId, tag = null) {
    const notes = await fileDb.readJson(FILE_NAME);
    let userNotes = notes.filter(note => note.ownerId === ownerId);

    if (tag) {
        userNotes = userNotes.filter(note => note.tags && note.tags.includes(tag));
    }

    return userNotes;
}

async function findById(id) {
    const notes = await fileDb.readJson(FILE_NAME);
    return notes.find(note => note.id === id) || null;
}

async function create(noteData) {
    const notes = await fileDb.readJson(FILE_NAME);
    notes.push(noteData);
    await fileDb.writeJson(FILE_NAME, notes);
    return noteData;
}

async function update(id, updatedNote) {
    const notes = await fileDb.readJson(FILE_NAME);
    const index = notes.findIndex(note => note.id === id);

    if (index !== -1) {
        notes[index] = updatedNote;
        await fileDb.writeJson(FILE_NAME, notes);
        return updatedNote;
    }
    return null;
}

async function remove(id) {
    const notes = await fileDb.readJson(FILE_NAME);
    const filteredNotes = notes.filter(note => note.id !== id);
    await fileDb.writeJson(FILE_NAME, filteredNotes);
    return true;
}

module.exports = {
    findByOwner,
    findById,
    create,
    update,
    remove,
};
