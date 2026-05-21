const habitModel = require('../models/habit.model');
const newid = require('../utils/id');
const AppError = require('../utils/AppErrors');

async function getHabits(userId, isCompleted) {
    return await habitModel.findByOwner(userId, isCompleted);
}

async function createHabit(userId, title, frequency) {
    const habitId = newid.generateId('h');

    const newHabit = {
        id: habitId,
        ownerId: userId,
        title: title,
        frequency: frequency || 'daily', 
        isCompleted: false, 
        createdAt: new Date().toISOString()
    };

    return await habitModel.create(newHabit);
}

async function getHabitById(habitId, userId) {
    const habit = await habitModel.findById(habitId);

    if (!habit) {
        throw new AppError('Habit not found', 404);
    }

    if (habit.ownerId !== userId) {
        throw new AppError('Access denied. This is not your habit.', 403);
    }

    return habit;
}

async function updateHabit(habitId, userId, updateData) {
    const oldHabit = await getHabitById(habitId, userId);

    const updatedHabit = {
        ...oldHabit,
        ...updateData,
        updatedAt: new Date().toISOString()
    };

    return await habitModel.update(habitId, updatedHabit);
}

async function deleteHabit(habitId, userId) {
    await getHabitById(habitId, userId);
    return await habitModel.remove(habitId);
}

module.exports = {
    getHabits,
    createHabit,
    getHabitById,
    updateHabit,
    deleteHabit
};