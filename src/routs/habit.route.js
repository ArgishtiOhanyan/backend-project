const express = require('express');
const habitController = require('../controllers/habit.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', habitController.getHabits);
router.post('/', habitController.create);

router.get('/:id', habitController.getOne);
router.put('/:id', habitController.update);
router.delete('/:id', habitController.remove);

module.exports = router;