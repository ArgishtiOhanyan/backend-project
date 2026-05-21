const express = require('express');
const noteController = require('../controllers/note.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', noteController.getAll);
router.post('/', noteController.create);
router.get('/:id', noteController.getOne);
router.put('/:id', noteController.update);
router.delete('/:id', noteController.remove);

module.exports = router;
