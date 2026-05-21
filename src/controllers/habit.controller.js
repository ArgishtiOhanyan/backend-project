const habitService = require('../services/habit.service');

const getHabits = async (req, res, next) => {
    try {
        const userId = req.user.id; 

        const habits = await habitService.getHabits(userId);
        res.status(200).json(habits);
    } catch (error) {
        next(error);
    }
};

const create = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { title, frequency } = req.body;

        const newHabit = await habitService.createHabit(userId, title, frequency);
        res.status(201).json(newHabit);
    } catch (error) {
        next(error);
    }
};

const getOne = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const habitId = req.params.id;

        const habit = await habitService.getHabitById(habitId, userId);
        res.status(200).json(habit);
    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const habitId = req.params.id;
        const updateData = req.body; 

        const updatedHabit = await habitService.updateHabit(habitId, userId, updateData);
        res.status(200).json(updatedHabit);
    } catch (error) {
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const habitId = req.params.id;

        await habitService.deleteHabit(habitId, userId);
        res.status(200).json({ message: 'Habit deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getHabits,
    create,
    getOne,
    update,
    remove
};