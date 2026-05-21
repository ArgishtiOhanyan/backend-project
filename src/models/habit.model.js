const fileDb = require('../utils/fileDB');

const FILE_NAME = 'habits.json';

async function findByOwner(ownerId, isCompleted = null) {
    const habits = await fileDb.readJson(FILE_NAME);
    let userHabits = habits.filter(habit => habit.ownerId === ownerId);

    return userHabits;
}

async function findById(id) {
    const habits = await fileDb.readJson(FILE_NAME);
    return habits.find(habit => habit.id === id) || null;
}

async function create(habitData) {
    const habits = await fileDb.readJson(FILE_NAME);
    habits.push(habitData);
    await fileDb.writeJson(FILE_NAME, habits);
    return habitData;
}

async function update(id, updatedHabit) {
    const habits = await fileDb.readJson(FILE_NAME);
    const index = habits.findIndex(habit => habit.id === id);
    
    if (index !== -1) {
        habits[index] = updatedHabit;
        await fileDb.writeJson(FILE_NAME, habits);
        return updatedHabit;
    }
    return null;
}

async function remove(id) {
    const habits = await fileDb.readJson(FILE_NAME);
    const filteredHabits = habits.filter(habit => habit.id !== id);
    await fileDb.writeJson(FILE_NAME, filteredHabits);
    return true;
}

module.exports = {
    findByOwner,
    findById,
    create,
    update,
    remove
};